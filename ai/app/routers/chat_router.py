from fastapi import APIRouter, HTTPException, Depends, Request, Query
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
from app.services.chat_service import generate_chat_response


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
    db: Session = Depends(get_db)
):
    """
    새 채팅방을 생성하고 첫 메시지를 전송합니다.
    (user_uuid를 Path 파라미터로 받습니다)
    """
    db_session = None
    try:
        user_uuid_bytes = user_uuid.bytes
        user_uuid_string = str(user_uuid)

        # 1. DB에서 사용자 정보 조회
        user = db.query(User).filter(User.uuid == user_uuid_bytes).first()

        # 2. git_analysis 정보만 추출
        git_analysis_info = (user.git_analysis or "GitHub 분석 정보 없음") if user else "GitHub 분석 정보 없음"

        # 3. app.state에서 qdrant_client 가져오기
        qdrant_client = request.app.state.qdrant_client

        session_uuid_obj = uuid.uuid4()
        user_message_uuid = uuid.uuid4()
        ai_message_uuid = uuid.uuid4()

        # 4. 새 ChatSession 생성 (DB)
        db_session = ChatSession(
            uuid=session_uuid_obj.bytes,
            user_uuid=user_uuid_bytes,
            title=request_data.content[:50] + ("..." if len(request_data.content) > 50 else "")
        )
        db.add(db_session)

        # 5. 사용자 첫 메시지 저장 (DB)
        db_user_msg = ChatMessage(
            uuid=user_message_uuid.bytes,
            session_uuid=session_uuid_obj.bytes,
            role="user",
            content=request_data.content
        )
        db.add(db_user_msg)

        # 6. AI 응답 생성 (chat_service 호출)
        ai_response = generate_chat_response(
            user_message=request_data.content,
            session_id=str(session_uuid_obj),
            user_info=git_analysis_info,
            user_uuid=user_uuid_string,
            qdrant_client=qdrant_client
        )

        # 7. AI 첫 응답 저장 (DB)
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

        return {"session": db_session, "ai_first_message": db_ai_msg}

    except Exception as e:
        db.rollback()
        print(f"Error creating new chat: {e}")
        raise HTTPException(status_code=500, detail=f"채팅 생성 실패: {e}")


@router.post("/{session_uuid}", response_model=ChatMessageResponse)
def send_message_to_session(
    session_uuid: uuid.UUID,
    request_data: MessageRequest,
    request: Request, # [추가] Request 객체 받기
    user_uuid: uuid.UUID = Query(..., alias="user_uuid"),
    db: Session = Depends(get_db)
):
    """
    기존 채팅방(세션)에 새 메시지를 전송합니다.
    (소유권 확인을 위해 user_uuid를 Query 파라미터로 받습니다)
    """
    user_uuid_bytes = user_uuid.bytes
    user_uuid_string = str(user_uuid)

    # 1. 세션 존재 및 소유권 확인
    db_session = db.query(ChatSession).filter(
        ChatSession.uuid == session_uuid.bytes,
        ChatSession.user_uuid == user_uuid_bytes
    ).first()

    if not db_session:
        raise HTTPException(status_code=404, detail="Chat session not found or access denied")

    # 2. DB에서 사용자 정보 조회
    user = db.query(User).filter(User.uuid == user_uuid_bytes).first()

    # 3. git_analysis 정보만 추출
    git_analysis_info = (user.git_analysis or "GitHub 분석 정보 없음") if user else "GitHub 분석 정보 없음"

    # 4. app.state에서 qdrant_client 가져오기
    qdrant_client = request.app.state.qdrant_client

    try:
        # 5. 사용자 메시지 저장 (DB)
        db_user_msg = ChatMessage(
            uuid=uuid.uuid4().bytes,
            session_uuid=session_uuid.bytes,
            role="user",
            content=request_data.content
        )
        db.add(db_user_msg)

        # 6. AI 응답 생성 (chat_service 호출)
        ai_response = generate_chat_response(
            user_message=request_data.content,
            session_id=str(session_uuid),
            user_info=git_analysis_info,
            user_uuid=user_uuid_string,
            qdrant_client=qdrant_client
        )

        # 7. AI 응답 저장 (DB)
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

        return db_ai_msg

    except Exception as e:
        db.rollback()
        print(f"Error sending message: {e}")
        raise HTTPException(status_code=500, detail=f"메시지 전송 실패: {e}")
