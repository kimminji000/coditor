from fastapi import APIRouter, HTTPException, Depends, Request, Query, BackgroundTasks
from sqlalchemy.orm import Session
import uuid
from typing import List

from app.db.session import get_db
from app.models.chat_session import ChatSession, ChatMessage
from app.models.user import User
from app.schemas.chat_schema import (
    MessageRequest,
    ChatMessageResponse,
    ChatSessionResponse,
    ChatSessionDetailResponse,
    NewChatResponse
)
# [수정] 백그라운드 함수를 포함하여 2개 import
from app.services.chat_service import generate_chat_response, run_chat_postprocessing


router = APIRouter(prefix="/chats", tags=["Chat"])


# --- API 엔드포인트 ---

@router.get("/user/{user_uuid}", response_model=List[ChatSessionResponse])
def get_user_chat_sessions(
    user_uuid: uuid.UUID,
    db: Session = Depends(get_db)
):
    """
    특정 사용자의 모든 채팅방(세션) 목록을 반환합니다.
    """
    sessions = db.query(ChatSession) \
        .filter(ChatSession.user_uuid == user_uuid.bytes) \
        .order_by(ChatSession.updated_at.desc()) \
        .all()
    return sessions


@router.get("/{session_uuid}", response_model=ChatSessionDetailResponse)
def get_chat_session_messages(
    session_uuid: uuid.UUID,
    user_uuid: uuid.UUID = Query(..., alias="user_uuid"),
    db: Session = Depends(get_db)
):
    """
    특정 채팅방의 정보와 모든 메시지 내역을 반환합니다.
    (반드시 ?user_uuid=... 쿼리 파라미터로 본인 UUID를 보내야 함)
    """
    session = db.query(ChatSession).filter(
        ChatSession.uuid == session_uuid.bytes,
        ChatSession.user_uuid == user_uuid.bytes
    ).first()

    if not session:
        raise HTTPException(status_code=404, detail="Chat session not found or access denied")

    return {"session": session, "messages": session.messages}


@router.post("/user/{user_uuid}", response_model=NewChatResponse)
def create_new_chat_session(
    user_uuid: uuid.UUID,
    request_data: MessageRequest,
    request: Request,
    background_tasks: BackgroundTasks, # [추가] BackgroundTasks 주입
    db: Session = Depends(get_db)
):
    """
    새 채팅방을 생성하고 첫 메시지를 전송합니다.
    (느린 작업은 백그라운드 처리)
    """
    db_session = None
    try:
        user_uuid_bytes = user_uuid.bytes
        user_uuid_string = str(user_uuid)

        # 1. DB에서 사용자 정보 조회
        user = db.query(User).filter(User.uuid == user_uuid_bytes).first()
        git_analysis_info = (user.git_analysis or "GitHub 분석 정보 없음") if user else "GitHub 분석 정보 없음"

        # 2. Qdrant 클라이언트 준비
        qdrant_client = request.app.state.qdrant_client

        session_uuid_obj = uuid.uuid4()
        session_uuid_str = str(session_uuid_obj) # [추가] 문자열 ID
        user_message_uuid = uuid.uuid4()
        ai_message_uuid = uuid.uuid4()

        # 3. DB 세션/메시지 준비 (Commit 전)
        db_session = ChatSession(
            uuid=session_uuid_obj.bytes,
            user_uuid=user_uuid_bytes,
            title=request_data.content[:50] + ("..." if len(request_data.content) > 50 else "")
        )
        db.add(db_session)

        db_user_msg = ChatMessage(
            uuid=user_message_uuid.bytes,
            session_uuid=session_uuid_obj.bytes,
            role="user",
            content=request_data.content
        )
        db.add(db_user_msg)

        # 4. AI 응답 생성 (빠른 작업만 수행)
        ai_response = generate_chat_response(
            user_message=request_data.content,
            session_id=session_uuid_str,
            user_info=git_analysis_info,
            user_uuid=user_uuid_string,
            qdrant_client=qdrant_client
        )

        # 5. AI 응답 DB 저장
        db_ai_msg = ChatMessage(
            uuid=ai_message_uuid.bytes,
            session_uuid=session_uuid_obj.bytes,
            role="ai",
            content=ai_response.content,
            metadata_json={"content_type": ai_response.content_type}
        )
        db.add(db_ai_msg)

        db.commit()

        db.refresh(db_session)
        db.refresh(db_ai_msg)

        # 6. [수정] 느린 작업(KPT, 로그)을 백그라운드로 위임
        background_tasks.add_task(
            run_chat_postprocessing,
            user_uuid=user_uuid_string,
            user_message=request_data.content,
            ai_content=ai_response.content
        )

        # 7. 사용자에게 즉시 응답 반환
        return {"session": db_session, "ai_first_message": db_ai_msg}

    except Exception as e:
        db.rollback()
        print(f"Error creating new chat: {e}")
        raise HTTPException(status_code=500, detail=f"채팅 생성 실패: {e}")


@router.post("/{session_uuid}", response_model=ChatMessageResponse)
def send_message_to_session(
    session_uuid: uuid.UUID,
    request_data: MessageRequest,
    request: Request,
    background_tasks: BackgroundTasks, # [추가] BackgroundTasks 주입
    user_uuid: uuid.UUID = Query(..., alias="user_uuid"),
    db: Session = Depends(get_db)
):
    """
    기존 채팅방(세션)에 새 메시지를 전송합니다.
    (느린 작업은 백그라운드 처리)
    """
    user_uuid_bytes = user_uuid.bytes
    user_uuid_string = str(user_uuid)
    session_uuid_str = str(session_uuid) # [추가] 문자열 ID

    # 1. 세션/유저/DB 정보 로드
    db_session = db.query(ChatSession).filter(
        ChatSession.uuid == session_uuid.bytes,
        ChatSession.user_uuid == user_uuid_bytes
    ).first()

    if not db_session:
        raise HTTPException(status_code=404, detail="Chat session not found or access denied")

    user = db.query(User).filter(User.uuid == user_uuid_bytes).first()
    git_analysis_info = (user.git_analysis or "GitHub 분석 정보 없음") if user else "GitHub 분석 정보 없음"
    qdrant_client = request.app.state.qdrant_client

    try:
        # 2. 사용자 메시지 DB 저장
        db_user_msg = ChatMessage(
            uuid=uuid.uuid4().bytes,
            session_uuid=session_uuid.bytes,
            role="user",
            content=request_data.content
        )
        db.add(db_user_msg)

        # 3. AI 응답 생성 (빠른 작업만 수행)
        ai_response = generate_chat_response(
            user_message=request_data.content,
            session_id=session_uuid_str,
            user_info=git_analysis_info,
            user_uuid=user_uuid_string,
            qdrant_client=qdrant_client
        )

        # 4. AI 응답 DB 저장
        db_ai_msg = ChatMessage(
            uuid=uuid.uuid4().bytes,
            session_uuid=session_uuid.bytes,
            role="ai",
            content=ai_response.content,
            metadata_json={"content_type": ai_response.content_type}
        )
        db.add(db_ai_msg)

        db.commit()
        db.refresh(db_ai_msg)

        # 5. [수정] 느린 작업(KPT, 로그)을 백그라운드로 위임
        background_tasks.add_task(
            run_chat_postprocessing,
            user_uuid=user_uuid_string,
            user_message=request_data.content,
            ai_content=ai_response.content
        )

        # 6. 사용자에게 즉시 응답 반환
        return db_ai_msg

    except Exception as e:
        db.rollback()
        print(f"Error sending message: {e}")
        raise HTTPException(status_code=500, detail=f"메시지 전송 실패: {e}")
