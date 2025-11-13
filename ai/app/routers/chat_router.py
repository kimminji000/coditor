from fastapi import APIRouter, HTTPException
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.services.chat_service import generate_chat_response

router = APIRouter(prefix="/chats", tags=["Chat"])


@router.post("", response_model=ChatResponse)
def chat(request: ChatRequest):
    """
    컨텍스트(Redis) 기반 채팅 API
    - session_id: 필수, 대화 내역을 유지하기 위한 키
    - content: 질문 내용
    - user_info: 선택, 사용자 프로필 정보
    """
    user_message = request.content
    session_id = request.session_id
    user_info = request.user_info

    # 유효성 검사
    if not user_message:
        raise HTTPException(status_code=400, detail="content 필드가 필요합니다.")

    if not session_id:
        raise HTTPException(
            status_code=400, detail="session_id 필드가 필요합니다. (대화 내역 유지용)"
        )

    try:
        response = generate_chat_response(
            user_message=user_message, session_id=session_id, user_info=user_info
        )
        return response

    except HTTPException as e:
        raise e

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"호출 실패: {e}")
