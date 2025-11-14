from fastapi import APIRouter, HTTPException
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.services.chat_service import generate_chat_response

router = APIRouter(prefix="/chats", tags=["Chat"])


@router.post("", response_model=ChatResponse)
def chat(request: ChatRequest):
    """
    컨텍스트 기반 채팅 API (의도 분기 포함)
    - session_id: 대화 내역 유지용
    - content: 질문
    - user_info: (선택) 유저 프로필
    - user_uuid: (선택) 깃허브 토큰 접근용
    """
    if not request.content or not request.session_id:
        raise HTTPException(
            status_code=400, detail="session_id와 content는 필수입니다."
        )

    try:
        response = generate_chat_response(
            user_message=request.content,
            session_id=request.session_id,
            user_info=request.user_info,
            user_uuid=request.user_uuid,
        )
        return response
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"호출 실패: {e}")
