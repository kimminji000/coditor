from langchain_openai import ChatOpenAI
from fastapi import HTTPException
from langchain_core.messages import HumanMessage
from app.schemas.chat_schema import ChatResponse
from app.config.settings import GPT_URL, GMS_API_KEY, CHAT_MODEL


def generate_chat_response(user_message: str) -> ChatResponse:
    """
    채팅
    """
    try:
        llm = ChatOpenAI(
            base_url=f"{GPT_URL}/",
            api_key=GMS_API_KEY,
            model=CHAT_MODEL,
        )

        messages = [HumanMessage(content=user_message)]
        response = llm.invoke(messages)

        return ChatResponse(response=response.content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gemini 호출 실패: {e}")
