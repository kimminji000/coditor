import json
from fastapi import HTTPException
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.tools import tool
from langchain.agents import AgentExecutor, create_tool_calling_agent
from langchain_community.chat_message_histories import RedisChatMessageHistory

from app.schemas.chat_schema import ChatResponse
from app.config.settings import (
    GPT_URL, GMS_API_KEY, CHAT_MODEL,
    PROJECT_ANALYSIS_MODEL, REDIS_URL
)
# 'architecture_service'의 실제 함수를 'gen_arch_service'라는 이름으로 가져옵니다.
from app.services.architecture_service import generate_architecture as gen_arch_service

# --- 1. LLM 정의 ---
# 에이전트는 "도구"를 다뤄야 하므로, 가장 똑똑한 모델을 쓰는 것이 좋습니다.
llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=PROJECT_ANALYSIS_MODEL,
    temperature=0
)

# --- 2. 에이전트 프롬프트 템플릿 정의 ---
# 'user_info'와 'history'를 컨텍스트로, 'agent_scratchpad'를 작업 공간으로 사용합니다.
agent_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "당신은 사용자의 상황을 잘 이해하는 AI 멘토입니다.\n"
        "아래 제공된 [사용자 정보]를 바탕으로 친절하게 답변해주세요.\n\n"
        "[사용자 정보]\n{user_info}\n\n"
        "당신은 'generate_architecture_tool' 도구를 사용할 수 있습니다."
        "만약 사용자가 특정 레포지토리의 아키텍처를 요청하면 *반드시* 도구를 사용하세요."
        "그 외 모든 대화는 도구 없이 직접 답변하세요."
    ),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{content}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"), # 에이전트의 "생각" 공간
])

# --- 3. Redis 히스토리 함수 (기존과 동일) ---
def get_redis_history(session_id: str):
    return RedisChatMessageHistory(session_id=session_id, url=REDIS_URL, ttl=3600 * 24 * 3)

# --- 4. 메인 서비스 함수 ---
# 이 함수가 이제 에이전트의 "실행기" 역할을 합니다.
def generate_chat_response(user_message: str, session_id: str, user_info: str = None, user_uuid: str = None) -> ChatResponse:
    """
    Tool-Calling 에이전트를 사용하여 사용자 의도를 파악하고,
    일반 대화 또는 아키텍처 도구를 호출합니다.
    """
    if not user_info:
        user_info = "정보 없음"

    # --- 5. "도구(Tool)" 정의 ---
    # @tool 데코레이터를 사용하여 함수를 랭체인 도구로 만듭니다.
    # 이 함수는 generate_chat_response 내부에 정의되어 user_uuid에 접근할 수 있습니다.
    @tool
    def generate_architecture_tool(owner: str, repo: str) -> str:
        """
        [도구 설명]
        사용자가 특정 GitHub 레포지토리(owner, repo)의 시스템 아키텍처,
        다이어그램, 또는 인프라 구조를 그려달라고 *명시적으로* 요청할 때만 사용합니다.
        """
        print(f"🤖 [Tool Call] generate_architecture_tool(owner={owner}, repo={repo})")

        if not user_uuid:
            return "Error: 아키텍처를 분석하려면 사용자 UUID가 필요합니다. (user_uuid is missing)"

        try:
            # 이전에 만든 실제 아키텍처 생성 서비스(gen_arch_service)를 호출합니다.
            arch_response = gen_arch_service(user_uuid, owner, repo)

            if not arch_response.mermaid_code:
                return f"Analysis Error: {arch_response.description}"

            # [중요] AI에게 이게 Mermaid 코드임을 알리는 특별한 태그를 붙여 반환합니다.
            return f"[MERMAID_DIAGRAM_START]\n{arch_response.mermaid_code}\n[MERMAID_DIAGRAM_END]"

        except HTTPException as e:
            return f"Error (HTTP {e.status_code}): {e.detail}"
        except Exception as e:
            return f"Error executing tool: {str(e)}"

    # 사용할 도구들을 리스트로 묶습니다.
    tools = [generate_architecture_tool]

    # --- 6. 에이전트 및 실행기 생성 ---
    agent = create_tool_calling_agent(llm, tools, agent_prompt)

    agent_executor = AgentExecutor(
        agent=agent,
        tools=tools,
        verbose=True,  # [중요] 터미널에 에이전트의 "생각" 과정을 모두 출력 (디버깅용)
        handle_parsing_errors=True # 파싱 오류 발생 시 에이전트가 스스로 처리
    )

    # --- 7. 에이전트 실행 ---
    # Redis에서 이전 대화 내역을 가져옵니다.
    history = get_redis_history(session_id).messages

    try:
        # 에이전트를 실행합니다. 'user_info'와 'history'를 컨텍스트로 전달합니다.
        response = agent_executor.invoke({
            "content": user_message,
            "history": history,
            "user_info": user_info,
        })

        # 에이전트의 최종 답변을 'ai_message'로 받습니다.
        ai_message = response.get("output", "죄송합니다. 응답을 생성하는 데 문제가 발생했습니다.")

        # --- 8. 응답 파싱 및 저장 ---

        # Redis에 사용자 질문과 AI의 답변을 저장합니다.
        history_store = get_redis_history(session_id)
        history_store.add_user_message(user_message)
        history_store.add_ai_message(ai_message) # (도구 호출 내용 포함)

        # AI의 답변이 우리가 정의한 Mermaid 태그로 시작하는지 확인합니다.
        if ai_message.startswith("[MERMAID_DIAGRAM_START]"):
            # 태그를 제거하고 순수 Mermaid 코드만 추출합니다.
            mermaid_code = ai_message.splitlines()[1].strip()

            return ChatResponse(content=mermaid_code, content_type="mermaid")
        else:
            # 일반 텍스트 답변입니다.
            return ChatResponse(content=ai_message, content_type="text")

    except Exception as e:
        print(f"[Agent Error] {e}")
        raise HTTPException(status_code=500, detail=f"AI Agent 실행 실패: {e}")
