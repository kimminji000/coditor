from langchain_google_genai import ChatGoogleGenerativeAI
from fastapi import APIRouter, HTTPException
from langchain_core.messages import HumanMessage
from app.services.llm_service import call_gemini
from app.config.settings import GEMINI_URL, GMS_API_KEY, CHAT_MODEL


def generate_chat_response(user_message: str) -> str:
    """
    채팅
    """
    try:
        response = call_gemini(user_message, CHAT_MODEL)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gemini 호출 실패: {e}")
