from fastapi import APIRouter, HTTPException
from app.config.settings import CHAT_MODEL
from app.services.llm_service import call_gemini
from app.schemas.chat_schema import ChatRequest, ChatResponse

router = APIRouter(prefix="/chat")


@router.post("", response_model=ChatResponse)
def chat(request: ChatRequest):
    """채팅"""
    user_message = request.content
    if not user_message:
        raise HTTPException(status_code=400, detail="content 필드가 필요합니다.")

    ai_response = call_gemini(user_message, CHAT_MODEL)
    return {"response": ai_response}
