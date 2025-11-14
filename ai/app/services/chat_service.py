from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables.history import RunnableWithMessageHistory
from langchain_community.chat_message_histories import RedisChatMessageHistory
from langchain_core.output_parsers import JsonOutputParser
from langchain_core.messages import SystemMessage
from pydantic import BaseModel
from fastapi import HTTPException
from app.schemas.chat_schema import ChatResponse
from app.config.settings import GPT_URL, GMS_API_KEY, CHAT_MODEL
from app.config.settings import REDIS_URL, PROJECT_ANALYSIS_MODEL
from app.services.architecture_service import generate_architecture

# --- 1. 라우터(의도 파악용) LLM 설정 ---

class ChatRouterOutput(BaseModel):
    """LLM이 사용자의 의도를 분석한 결과"""
    intent: str # "chat" 또는 "architecture"
    owner: Optional[str] = None
    repo: Optional[str] = None

# 의도 파악용 LLM (JSON 출력 설정)
router_llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=CHAT_MODEL, # 비교적 간단한 작업이라 CHAT_MODEL 사용
    temperature=0
).with_structured_output(ChatRouterOutput)

router_prompt = ChatPromptTemplate.from_messages([
    SystemMessage(content="""
You are an intent router. Analyze the user's latest message and chat history.
Decide whether to "chat" or "architecture".

- "architecture": Use *only if* the user asks for a system architecture, diagram, or infrastructure of a *specific GitHub repository*.
- "chat": Use for all other general conversation.

You MUST extract "owner" and "repo" if the intent is "architecture".
If the owner/repo is missing, set intent to "chat" and ask the user for it.
"""),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{content}")
])

# 의도 파악 체인
intent_chain = router_prompt | router_llm

# --- 2. 일반 대화용 LLM 설정 (기존과 동일) ---
chat_llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=CHAT_MODEL,
    temperature=0.7
)

chat_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "You are a helpful AI mentor.\nUse the following user info for context:\n[User Info]\n{user_info}"
    ),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{content}"),
])

def get_redis_history(session_id: str):
    return RedisChatMessageHistory(session_id=session_id, url=REDIS_URL, ttl=3600 * 24 * 3)

chat_chain = RunnableWithMessageHistory(
    chat_prompt | chat_llm,
    get_redis_history,
    input_messages_key="content",
    history_messages_key="history",
    )

# --- 3. 메인 서비스 함수 ---

def generate_chat_response(user_message: str, session_id: str, user_info: str = None, user_uuid: str = None) -> ChatResponse:
    """
    사용자 의도를 파악하고 적절한 응답 (텍스트 또는 Mermaid)을 반환
    """
    if not user_info:
        user_info = "정보 없음"

    # 1. 의도 파악 (LLM 1차 호출)
    history = get_redis_history(session_id).messages
    intent_result = intent_chain.invoke({
        "history": history,
        "content": user_message
    })

    # 2. 의도에 따라 분기
    if intent_result.intent == "architecture" and intent_result.owner and intent_result.repo:
        # 2a. 아키텍처 생성
        print(f"🤖 [Intent: Architecture] {intent_result.owner}/{intent_result.repo} 분석 시작")
        try:
            # user_uuid가 없으면 아키텍처 분석 불가
            if not user_uuid:
                return ChatResponse(content="아키텍처 분석을 위해 사용자 인증이 필요합니다.", content_type="text")

            # 아키텍처 "도구" 호출
            arch_response = generate_architecture(user_uuid, intent_result.owner, intent_result.repo)

            # 대화 기록에 저장
            history_store = get_redis_history(session_id)
            history_store.add_user_message(user_message)
            history_store.add_ai_message(arch_response.mermaid_code) # 기록에는 mermaid 코드 원본 저장

            return ChatResponse(
                content=arch_response.mermaid_code,
                content_type="mermaid"
            )
        except Exception as e:
            print(f"Error during architecture generation: {e}")
            return ChatResponse(content=f"아키텍처 분석 중 오류 발생: {e}", content_type="text")

    else:
        # 2b. 일반 대화
        print("🤖 [Intent: Chat] 일반 대화 응답")

        # chat_chain은 RunnableWithMessageHistory라서 자동으로 기록 저장됨
        response = chat_chain.invoke(
            {"content": user_message, "user_info": user_info},
            config={"configurable": {"session_id": session_id}}
        )
        return ChatResponse(content=response.content, content_type="text")
