import json
from typing import Annotated, Sequence, TypedDict
from fastapi import HTTPException
from langchain_openai import ChatOpenAI
from langchain_core.messages import BaseMessage, SystemMessage, ToolMessage, HumanMessage, AIMessage
from langchain_core.tools import tool
from langchain_core.runnables import RunnableConfig
from langgraph.graph import StateGraph, END
from langgraph.graph.message import add_messages
from langchain_community.chat_message_histories import RedisChatMessageHistory

from app.schemas.chat_schema import ChatResponse
from app.config.settings import (
    GPT_URL, GMS_API_KEY, CHAT_MODEL,
    PROJECT_ANALYSIS_MODEL, REDIS_URL
)
from app.services.architecture_service import generate_architecture as gen_arch_service

# --- 1. LLM 정의 ---
llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=PROJECT_ANALYSIS_MODEL,
    temperature=0
)

# --- 2. Agent State 정의 ---
class AgentState(TypedDict):
    """에이전트의 상태를 정의합니다."""
    messages: Annotated[Sequence[BaseMessage], add_messages]
    user_info: str
    user_uuid: str

# --- 3. Redis 히스토리 함수 ---
def get_redis_history(session_id: str):
    return RedisChatMessageHistory(session_id=session_id, url=REDIS_URL, ttl=3600 * 24 * 3)

# --- 4. 도구(Tool) 정의 함수 ---
def create_tools(user_uuid: str):
    """user_uuid를 클로저로 캡처하는 도구를 생성합니다."""

    @tool
    def generate_architecture_tool(owner: str, repo: str) -> str:
        """
        사용자가 특정 GitHub 레포지토리(owner, repo)의 시스템 아키텍처,
        다이어그램, 또는 인프라 구조를 그려달라고 명시적으로 요청할 때만 사용합니다.

        Args:
            owner: GitHub 레포지토리 소유자
            repo: 레포지토리 이름
        """
        print(f"🤖 [Tool Call] generate_architecture_tool(owner={owner}, repo={repo})")

        if not user_uuid:
            return "Error: 아키텍처를 분석하려면 사용자 UUID가 필요합니다."

        try:
            arch_response = gen_arch_service(user_uuid, owner, repo)

            if not arch_response.mermaid_code:
                return f"Analysis Error: {arch_response.description}"

            return f"[MERMAID_DIAGRAM_START]\n{arch_response.mermaid_code}\n[MERMAID_DIAGRAM_END]"

        except HTTPException as e:
            return f"Error (HTTP {e.status_code}): {e.detail}"
        except Exception as e:
            return f"Error executing tool: {str(e)}"

    return [generate_architecture_tool]

# --- 5. 노드(Node) 정의 ---
def call_model(state: AgentState, config: RunnableConfig):
    """LLM을 호출하는 노드입니다."""
    system_prompt = SystemMessage(
        content=f"당신은 사용자의 상황을 잘 이해하는 AI 멘토입니다.\n"
                f"아래 제공된 [사용자 정보]를 바탕으로 친절하게 답변해주세요.\n\n"
                f"[사용자 정보]\n{state['user_info']}\n\n"
                f"당신은 'generate_architecture_tool' 도구를 사용할 수 있습니다. "
                f"만약 사용자가 특정 레포지토리의 아키텍처를 요청하면 *반드시* 도구를 사용하세요. "
                f"그 외 모든 대화는 도구 없이 직접 답변하세요."
    )

    # 도구를 바인딩
    tools = create_tools(state['user_uuid'])
    model_with_tools = llm.bind_tools(tools)

    response = model_with_tools.invoke(
        [system_prompt] + list(state["messages"]),
        config
    )

    return {"messages": [response]}

def tool_node(state: AgentState):
    """도구를 실행하는 노드입니다."""
    tools = create_tools(state['user_uuid'])
    tools_by_name = {tool.name: tool for tool in tools}

    outputs = []
    last_message = state["messages"][-1]

    for tool_call in last_message.tool_calls:
        tool_result = tools_by_name[tool_call["name"]].invoke(tool_call["args"])
        outputs.append(
            ToolMessage(
                content=json.dumps(tool_result) if not isinstance(tool_result, str) else tool_result,
                name=tool_call["name"],
                tool_call_id=tool_call["id"],
            )
        )

    return {"messages": outputs}

# --- 6. 조건부 엣지(Conditional Edge) 정의 ---
def should_continue(state: AgentState):
    """도구를 계속 호출할지 종료할지 결정합니다."""
    messages = state["messages"]
    last_message = messages[-1]

    # 도구 호출이 없으면 종료
    if not last_message.tool_calls:
        return "end"
    else:
        return "continue"

# --- 7. 그래프 생성 ---
def create_agent_graph():
    """LangGraph 기반 에이전트 그래프를 생성합니다."""
    workflow = StateGraph(AgentState)

    # 노드 추가
    workflow.add_node("agent", call_model)
    workflow.add_node("tools", tool_node)

    # 시작점 설정
    workflow.set_entry_point("agent")

    # 조건부 엣지 추가
    workflow.add_conditional_edges(
        "agent",
        should_continue,
        {
            "continue": "tools",
            "end": END,
        },
    )

    # 도구 실행 후 다시 에이전트로
    workflow.add_edge("tools", "agent")

    # 컴파일
    return workflow.compile()

# --- 8. 메인 서비스 함수 ---
def generate_chat_response(
    user_message: str,
    session_id: str,
    user_info: str = None,
    user_uuid: str = None
) -> ChatResponse:
    """
    LangGraph를 사용하여 사용자 의도를 파악하고,
    일반 대화 또는 아키텍처 도구를 호출합니다.
    """
    if not user_info:
        user_info = "정보 없음"

    # Redis에서 이전 대화 내역 가져오기
    history_store = get_redis_history(session_id)
    history_messages = history_store.messages

    # 그래프 생성
    graph = create_agent_graph()

    try:
        # 그래프 실행
        result = graph.invoke({
            "messages": history_messages + [HumanMessage(content=user_message)],
            "user_info": user_info,
            "user_uuid": user_uuid,
        })

        # 마지막 AI 메시지 추출
        ai_message = result["messages"][-1]
        ai_content = ai_message.content if hasattr(ai_message, 'content') else str(ai_message)

        # Redis에 저장
        history_store.add_user_message(user_message)
        history_store.add_ai_message(ai_content)

        # Mermaid 다이어그램 응답 처리
        if "[MERMAID_DIAGRAM_START]" in ai_content:
            lines = ai_content.split("\n")
            mermaid_code = "\n".join([
                line for line in lines
                if line and "[MERMAID_DIAGRAM" not in line
            ]).strip()

            return ChatResponse(content=mermaid_code, content_type="mermaid")
        else:
            return ChatResponse(content=ai_content, content_type="text")

    except Exception as e:
        print(f"[Agent Error] {e}")
        raise HTTPException(status_code=500, detail=f"AI Agent 실행 실패: {e}")
