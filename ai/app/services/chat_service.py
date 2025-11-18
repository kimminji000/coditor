import json
import re
from typing import Annotated, Sequence, TypedDict, List, Optional
from fastapi import HTTPException

from pydantic import BaseModel
from langchain_openai import ChatOpenAI
from langchain_core.messages import (
    BaseMessage,
    SystemMessage,
    ToolMessage,
    HumanMessage,
)
from langchain_core.tools import tool
from langchain_core.runnables import RunnableConfig
from langgraph.graph import StateGraph, END
from langgraph.graph.message import add_messages
from langchain_community.chat_message_histories import RedisChatMessageHistory

# QdrantClient 타입 힌트용
from qdrant_client import QdrantClient

from app.config.settings import (
    GPT_URL,
    GMS_API_KEY,
    CHAT_MODEL,
    PROJECT_ANALYSIS_MODEL,
    REDIS_URL,
)
from app.services.architecture_service import generate_architecture as gen_arch_service
from app.schemas.architecture_schema import ArchitectureResponse
from app.services.til.til_classifier import classify_and_save_kpt
from app.services.til.til_collector import save_daily_chatlog

# --- GitHub 검색 서비스 import ---
from app.services.github_search_service import search_github_repositories
from app.schemas.github_search_schema import GitHubSearchResponse

# ---유사 프로젝트 검색 서비스 import ---
from app.services.similar_projects_service import find_similar_projects_by_vector
from app.schemas.similar_project_schema import SimilarItem
# ---


class ChatServiceResponse(BaseModel):
    """LangGraph 서비스의 내부 응답 스키마"""

    content: str
    content_type: str = "text"


# --- 1. LLM 정의 (전역) ---
llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=PROJECT_ANALYSIS_MODEL,
    temperature=0,
)


# --- 2. 도구(Tool) 정의 (전역) ---
@tool
def generate_architecture_tool(owner: str, repo: str) -> str:
    """
    사용자가 특정 GitHub 레포지토리(owner, repo)의 시스템 아키텍처,
    다이어그램, 또는 인프라 구조를 그려달라고 명시적으로 요청할 때만 사용합니다.

    [중요 지침]
    1. 반드시 'architecture-beta' 문법을 사용하세요.
    2. ID(식별자)에는 절대로 하이픈(-)을 쓰지 마세요. (예: 'react-dom' -> 'reactdom')
    3. 라벨([]) 안에는 특수 문자를 절대 포함하지 마세요. (예: 'package.json' -> 'package json')

    Args:
        owner: GitHub 레포지토리 소유자
        repo: 레포지토리 이름
    """
    # 이 도구는 시그니처(함수명, 설명, 인자)만 제공합니다.
    # 실제 실행 로직은 tool_node에 있습니다.
    pass

# --- GitHub 검색 도구 정의 ---
@tool
def search_github_repositories(user_query: str, page: int = 1, per_page: int = 5) -> str:
    """
    사용자가 자연어(한글 등)로 GitHub 저장소를 검색하고 싶을 때 사용합니다.
    (예: "React와 Spring Boot 쓴 프로젝트 찾아줘", "파이썬 머신러닝 프로젝트 추천해줘")

    Args:
        user_query: 사용자의 원본 자연어 검색어. (LLM이 번역하거나 수정하지 않은 원본)
        page: 페이지 번호 (기본값 1)
        per_page: 반환할 결과 수 (기본값 5)
    """
    # 실제 로직은 tool_node에 있습니다.
    pass
# ---

# --- 유사 프로젝트 검색 도구 정의 ---
@tool
def find_similar_projects(project_uuid: str, limit: int = 3) -> str:
    """
    현재 DB에 저장된 프로젝트 중, 주어진 project_uuid와 가장 유사한 프로젝트를
    최대 3개(limit)까지 찾아줍니다. 사용자가 "이 프로젝트랑 비슷한 거 찾아줘"라고
    특정 프로젝트를 지칭할 때 사용합니다.

    Args:
        project_uuid: 유사도 비교의 기준이 될 프로젝트의 UUID
        limit: 반환할 최대 프로젝트 개수 (기본값 3)
    """
    # 실제 로직은 tool_node에 있습니다.
    pass
# ---

# 도구 리스트를 전역으로 생성
tools = [generate_architecture_tool, search_github_repositories, find_similar_projects]
# 도구 이름으로 실제 도구 함수를 매핑
tools_by_name = {t.name: t for t in tools}


# --- 3. Agent State 정의 (전역) ---
class AgentState(TypedDict):
    """에이전트의 상태를 정의합니다."""

    messages: Annotated[Sequence[BaseMessage], add_messages]
    user_info: str
    user_uuid: str
    qdrant_client: Optional[QdrantClient] # [추가] Qdrant 클라이언트 필드

# --- 4. Redis 히스토리 함수 (전역) ---
def get_redis_history(session_id: str):
    return RedisChatMessageHistory(
        session_id=session_id, url=REDIS_URL, ttl=3600 * 24 * 3
    )


# --- Mermaid 코드 정제 헬퍼 함수 ---
def sanitize_mermaid_code(code: str) -> str:
    """
    GMS가 생성한 Mermaid 코드의 문법 오류를 강력하게 정제합니다.
    """
    try:
        # 1. 주석(%%) 제거
        code = re.sub(r"%%.*", "", code)

        # 2. 라벨([]) 내부 정제 함수
        def clean_label(match):
            label_content = match.group(1)
            # 알파벳, 숫자, 한글, 공백을 제외한 모든 특수문자 제거
            cleaned = re.sub(r"[^a-zA-Z0-9가-힣\s]", " ", label_content)
            # 연속된 공백을 하나로 줄임
            cleaned = re.sub(r"\s+", " ", cleaned).strip()
            return f"[{cleaned}]"

        code = re.sub(r"\[(.*?)\]", clean_label, code)

        # 3. 식별자(ID) 정제 (하이픈 제거)
        definitions = re.finditer(r"(service|group)\s+([a-zA-Z0-9_-]+)", code)

        replacements = {}
        for match in definitions:
            dirty_id = match.group(2)
            if "-" in dirty_id:
                clean_id = dirty_id.replace("-", "")
                replacements[dirty_id] = clean_id

        for dirty_id, clean_id in replacements.items():
            code = code.replace(dirty_id, clean_id)

        return code

    except Exception as e:
        print(f"Sanitization Warning: {e}")
        return code

    # --- 5. 노드(Node) 정의 (전역) ---


def call_model(state: AgentState, config: RunnableConfig):
    """LLM을 호출하는 노드입니다."""

    # 프롬프트 업데이트 (3개 도구 모두 설명)
    system_prompt = SystemMessage(
        content=f"당신은 사용자의 상황을 잘 이해하는 AI 멘토입니다.\n"
                f"아래 제공된 [사용자 정보]를 바탕으로 친절하게 답변해주세요.\n\n"
                f"[사용자 정보]\n{state['user_info']}\n\n"
                f"당신은 {len(tools)}개의 도구를 사용할 수 있습니다: {', '.join([t.name for t in tools])}. "
                f"만약 사용자가 특정 레포지토리의 아키텍처를 요청하면 'generate_architecture_tool'을 사용하세요. "
                f"만약 사용자가 GitHub에서 프로젝트를 찾아달라고 요청하면 'search_github_repositories' 도구를 사용하세요. "
                f"만약 사용자가 특정 프로젝트와 '유사한' 프로젝트를 찾아달라고 하면 'find_similar_projects' 도구를 사용하세요. "
                f"그 외 모든 대화는 도구 없이 직접 답변하세요."
                f"[중요] 도구 실행 결과가 JSON 객체이면, "
                f"그 JSON 객체를 그대로 텍스트로 변환(json.dumps)하여 사용자에게 반환하세요. 자연어로 바꾸지 마세요."
    )

    model_with_tools = llm.bind_tools(tools)
    messages = [system_prompt] + list(state["messages"])

    response = model_with_tools.invoke(messages, config)
    return {"messages": [response]}


def tool_node(state: AgentState):
    """도구를 실행하는 노드입니다."""

    user_uuid = state.get("user_uuid")
    # AgentState에서 qdrant_client 가져오기
    qdrant_client = state.get("qdrant_client")

    outputs = []
    last_message = state["messages"][-1]

    for tool_call in last_message.tool_calls:
        tool_name = tool_call["name"]
        tool_args = tool_call["args"]
        result_obj = {}

        if tool_name == "generate_architecture_tool":
            if not user_uuid:
                result_obj = {"error": "아키텍처 분석을 위해 사용자 UUID가 필요합니다."}
            else:
                try:
                    arch_response: ArchitectureResponse = gen_arch_service(
                        user_uuid, tool_args["owner"], tool_args["repo"]
                    )

                    if not arch_response.mermaid_code:
                        result_obj = {"error": arch_response.description}
                    else:
                        clean_code = sanitize_mermaid_code(arch_response.mermaid_code)
                        result_obj = arch_response.model_dump()
                        result_obj["mermaid_code"] = clean_code

                except HTTPException as e:
                    result_obj = {"error": f"HTTP {e.status_code}: {e.detail}"}
                except Exception as e:
                    result_obj = {"error": f"Tool 실행 중 오류: {str(e)}"}

        elif tool_name == "search_github_repositories":
            try:
                # 실제 서비스 로직 호출
                search_result: GitHubSearchResponse = search_github_repositories(
                    user_query=tool_args["user_query"],
                    page=tool_args.get("page", 1),
                    per_page=tool_args.get("per_page", 5)
                )
                result_obj = search_result.model_dump()

            except HTTPException as e:
                result_obj = {"error": f"HTTP {e.status_code}: {e.detail}"}
            except Exception as e:
                result_obj = {"error": f"Tool 실행 중 오류: {str(e)}"}

        # --- 유사 프로젝트 검색 도구 처리 ---
        elif tool_name == "find_similar_projects":
            if not qdrant_client:
                result_obj = {"error": "Qdrant 클라이언트가 초기화되지 않았습니다."}
            else:
                try:
                    project_uuid = tool_args["project_uuid"]
                    limit = tool_args.get("limit", 3)

                    # 1. 기준 벡터 조회 (similar_projects_router.py 로직 참고)
                    hit = qdrant_client.retrieve(
                        collection_name="projects",
                        ids=[project_uuid],
                        with_vectors=True,
                    )
                    if not hit:
                        raise HTTPException(
                            status_code=404, detail=f"기준 프로젝트({project_uuid})를 찾을 수 없습니다."
                        )

                    target_vector = hit[0].vector
                    if not target_vector:
                        raise HTTPException(
                            status_code=404, detail=f"기준 프로젝트({project_uuid})의 벡터를 찾을 수 없습니다."
                        )

                    # 2. 유사도 검색 서비스 호출
                    similar_projects: List[SimilarItem] = find_similar_projects_by_vector(
                        qdrant_client=qdrant_client,
                        query_vector=target_vector,
                        base_uuid=project_uuid,
                        similarity_threshold=0.8, # 임계값 (조정 가능)
                        limit=limit,
                    )
                    # Pydantic 모델 리스트를 dict 리스트로 변환
                    result_obj = {
                        "base_project": project_uuid,
                        "similar_projects": [item.model_dump() for item in similar_projects]
                    }

                except HTTPException as e:
                    result_obj = {"error": f"HTTP {e.status_code}: {e.detail}"}
                except Exception as e:
                    result_obj = {"error": f"Tool 실행 중 오류: {str(e)}"}

        else:
            result_obj = {"error": f"알 수 없는 도구: {tool_name}"}

        # 결과를 JSON 문자열로 변환하여 ToolMessage에 담습니다.
        outputs.append(
            ToolMessage(
                content=json.dumps(result_obj, ensure_ascii=False),
                name=tool_name,
                tool_call_id=tool_call["id"],
            )
        )

    return {"messages": outputs}


# --- 6. 그래프 생성 함수 (전역) ---
def create_agent_graph():
    """LangGraph 기반 에이전트 그래프를 생성합니다."""
    workflow = StateGraph(AgentState)
    workflow.add_node("agent", call_model)
    workflow.add_node("tools", tool_node)

    workflow.set_entry_point("agent")

    workflow.add_conditional_edges(
        "agent",
        should_continue,
        {
            "continue": "tools",
            "end": END,
        },
    )
    workflow.add_edge("tools", "agent")
    return workflow.compile()


def should_continue(state: AgentState):
    """도구를 계속 호출할지 종료할지 결정합니다."""
    last_message = state["messages"][-1]
    return "continue" if last_message.tool_calls else "end"


# --- 7. 그래프를 서버 시작 시 한 번만 컴파일 ---
print("🚀 Compiling LangGraph Agent... (This should happen only once)")
compiled_agent_graph = create_agent_graph()
print("✅ LangGraph Agent compiled successfully.")


# --- 8. 메인 서비스 함수 ---
def generate_chat_response(
    user_message: str,
    session_id: str,
    user_info: str = None,
    user_uuid: str = None,
    qdrant_client: Optional[QdrantClient] = None # [추가] qdrant_client 받기
) -> ChatServiceResponse:
    """
    (개선됨) 컴파일된 LangGraph를 사용하여 사용자 의도를 파악하고,
    일반 대화 또는 도구를 호출합니다.
    """
    if not user_info:
        user_info = "정보 없음"

    history_store = get_redis_history(session_id)
    history_messages = history_store.messages

    try:
        # invoke 시 qdrant_client를 AgentState에 주입
        result = compiled_agent_graph.invoke(
            {
                "messages": history_messages + [HumanMessage(content=user_message)],
                "user_info": user_info,
                "user_uuid": user_uuid,
                "qdrant_client": qdrant_client
            }
        )

        ai_message = result["messages"][-1]
        ai_content = (
            ai_message.content if hasattr(ai_message, "content") else str(ai_message)
        )

        # Redis에 저장 (사용자 메시지 + AI의 최종 응답)
        history_store.add_user_message(user_message)
        history_store.add_ai_message(ai_content)

        if user_uuid:
            save_daily_chatlog(user_uuid, "user", user_message)
            save_daily_chatlog(user_uuid, "assistant", ai_content)

            try:
                classify_and_save_kpt(user_uuid, user_message, ai_content)
            except Exception as e:
                print("[KPT Classify Error]", e)

        # JSON 파싱 로직 (3가지 케이스 모두 처리)
        try:
            data = json.loads(ai_content)
            if "mermaid_code" in data and data["mermaid_code"]:
                # 1. 아키텍처 결과
                return ChatServiceResponse(
                    content=data["mermaid_code"], content_type="mermaid"
                )
            elif "repositories" in data:
                # 2. GitHub 검색 결과
                return ChatServiceResponse(
                    content=ai_content, content_type="json_text" # 프론트와 "github_search" 등으로 약속 가능
                )
            elif "similar_projects" in data:
                return ChatServiceResponse(
                    content=ai_content, content_type="json_text" # 프론트와 "similar_projects" 등으로 약속 가능
                )
            else:
                # 4. 유효한 JSON이지만 오류 (예: {"error": ...})
                return ChatServiceResponse(
                    content=f"오류: {data.get('error', ai_content)}",
                    content_type="text",
                )
        except (json.JSONDecodeError, TypeError):
            # 5. AI가 일반 텍스트(자연어)로 응답한 경우
            return ChatServiceResponse(content=ai_content, content_type="text")

    except Exception as e:
        print(f"[Agent Error] {e}")
        raise HTTPException(status_code=500, detail=f"AI Agent 실행 실패: {e}")
