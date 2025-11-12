from fastapi import APIRouter, HTTPException
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.services.chat_service import generate_chat_response

router = APIRouter(prefix="/chat", tags=["Chat"])


@router.post("", response_model=ChatResponse)
def chat(request: ChatRequest):
    """
    채팅 API
    """
    user_message = request.content
    if not user_message:
        raise HTTPException(status_code=400, detail="content 필드가 필요합니다.")

    try:
        response_text = generate_chat_response(user_message)
        return ChatResponse(response=response_text)
    except HTTPException as e:
        raise e

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"호출 실패: {e}")
