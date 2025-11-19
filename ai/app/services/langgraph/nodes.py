import json
from fastapi import HTTPException
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, ToolMessage
from langchain_core.runnables import RunnableConfig
from typing import List

# LLM 및 설정
from app.config.settings import (
    GPT_URL,
    GMS_API_KEY,
    CHAT_MODEL,
)

# Graph 관련
from .agent_state import AgentState
from .tools import tools
from .utils import sanitize_mermaid_code

# Tool이 실제 호출할 서비스들
from app.services.architecture_service import generate_architecture as gen_arch_service
from app.services.github_search_service import search_github_repos
from app.services.similar_projects_service import find_similar_projects_by_vector

# Tool이 반환할 스키마들
from app.schemas.architecture_schema import ArchitectureResponse
from app.schemas.github_search_schema import GitHubSearchResponse
from app.schemas.similar_project_schema import SimilarItem

# --- 1. LLM 정의 (전역) ---
llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=CHAT_MODEL,
    temperature=0,
)

# --- 2. 노드(Node) 정의 ---


def call_model(state: AgentState, config: RunnableConfig):
    """LLM을 호출하는 노드입니다."""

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
    qdrant_client = state.get("qdrant_client")

    outputs = []
    last_message = state["messages"][-1]

    for tool_call in last_message.tool_calls:
        tool_name = tool_call["name"]
        tool_args = tool_call["args"]
        result_obj = {}

        try:
            if tool_name == "generate_architecture_tool":
                if not user_uuid:
                    result_obj = {
                        "error": "아키텍처 분석을 위해 사용자 UUID가 필요합니다."
                    }
                else:
                    arch_response: ArchitectureResponse = gen_arch_service(
                        user_uuid, tool_args["owner"], tool_args["repo"]
                    )

                    if not arch_response.mermaid_code:
                        result_obj = {"error": arch_response.description}
                    else:
                        clean_code = sanitize_mermaid_code(arch_response.mermaid_code)
                        result_obj = arch_response.model_dump()
                        result_obj["mermaid_code"] = clean_code

            elif tool_name == "search_github_repositories":
                search_result: GitHubSearchResponse = search_github_repos(
                    user_query=tool_args["user_query"],
                    page=tool_args.get("page", 1),
                    per_page=tool_args.get("per_page", 5),
                )
                result_obj = search_result.model_dump()

            elif tool_name == "find_similar_projects":
                if not qdrant_client:
                    result_obj = {"error": "Qdrant 클라이언트가 초기화되지 않았습니다."}
                else:
                    project_uuid = tool_args["project_uuid"]
                    limit = tool_args.get("limit", 3)

                    # 1. 기준 벡터 조회
                    hit = qdrant_client.retrieve(
                        collection_name="projects",
                        ids=[project_uuid],
                        with_vectors=True,
                    )
                    if not hit:
                        raise HTTPException(
                            status_code=404,
                            detail=f"기준 프로젝트({project_uuid})를 찾을 수 없습니다.",
                        )

                    target_vector = hit[0].vector
                    if not target_vector:
                        raise HTTPException(
                            status_code=404,
                            detail=f"기준 프로젝트({project_uuid})의 벡터를 찾을 수 없습니다.",
                        )

                    # 2. 유사도 검색 서비스 호출
                    similar_projects: List[SimilarItem] = (
                        find_similar_projects_by_vector(
                            qdrant_client=qdrant_client,
                            query_vector=target_vector,
                            base_uuid=project_uuid,
                            similarity_threshold=0.8,
                            limit=limit,
                        )
                    )
                    result_obj = {
                        "base_project": project_uuid,
                        "similar_projects": [
                            item.model_dump() for item in similar_projects
                        ],
                    }

            else:
                result_obj = {"error": f"알 수 없는 도구: {tool_name}"}

        except HTTPException as e:
            result_obj = {"error": f"HTTP {e.status_code}: {e.detail}"}
        except Exception as e:
            result_obj = {"error": f"Tool 실행 중 오류: {str(e)}"}

        # 결과를 JSON 문자열로 변환
        outputs.append(
            ToolMessage(
                content=json.dumps(result_obj, ensure_ascii=False),
                name=tool_name,
                tool_call_id=tool_call["id"],
            )
        )

    return {"messages": outputs}
