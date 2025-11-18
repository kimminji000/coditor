import json
from typing import Optional
from fastapi import HTTPException
from pydantic import BaseModel
from qdrant_client import QdrantClient
from langchain_core.messages import HumanMessage

# --- 내부 로직 임포트 ---
from app.services.langgraph.graph import compiled_agent_graph
from app.services.langgraph.utils import get_redis_history

# --- 후처리 서비스 임포트 ---
from app.services.til.til_classifier import classify_and_save_kpt
from app.services.til.til_collector import save_daily_chatlog


class ChatServiceResponse(BaseModel):
    """LangGraph 서비스의 내부 응답 스키마"""
    content: str
    content_type: str = "text"


# --- 8. 메인 서비스 함수 (퍼사드) ---
def generate_chat_response(
    user_message: str,
    session_id: str,
    user_info: str = None,
    user_uuid: str = None,
    qdrant_client: Optional[QdrantClient] = None
) -> ChatServiceResponse:
    """
    컴파일된 LangGraph를 호출하고, KPT/로그 저장 등 후처리를 수행합니다.
    """
    if not user_info:
        user_info = "정보 없음"

    history_store = get_redis_history(session_id)
    history_messages = history_store.messages

    try:
        # 1. LangGraph 에이전트 호출
        #    (AgentState에 필요한 모든 정보를 주입)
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

        # 2. Redis 히스토리 저장
        history_store.add_user_message(user_message)
        history_store.add_ai_message(ai_content)

        # 3. KPT 및 일일 로그 저장 (후처리)
        if user_uuid:
            save_daily_chatlog(user_uuid, "user", user_message)
            save_daily_chatlog(user_uuid, "assistant", ai_content)

            try:
                classify_and_save_kpt(user_uuid, user_message, ai_content)
            except Exception as e:
                print("[KPT Classify Error]", e)

        # 4. 최종 응답 파싱 및 반환
        try:
            data = json.loads(ai_content)

            # 도구 호출 결과 (JSON) 파싱
            if "mermaid_code" in data and data["mermaid_code"]:
                return ChatServiceResponse(
                    content=data["mermaid_code"], content_type="mermaid"
                )
            elif "repositories" in data:
                return ChatServiceResponse(
                    content=ai_content, content_type="json_text"
                )
            elif "similar_projects" in data:
                return ChatServiceResponse(
                    content=ai_content, content_type="json_text"
                )
            else:
                # 유효한 JSON이지만 오류 (예: {"error": ...})
                return ChatServiceResponse(
                    content=f"오류: {data.get('error', ai_content)}",
                    content_type="text",
                )
        except (json.JSONDecodeError, TypeError):
            # AI가 일반 텍스트(자연어)로 응답한 경우
            return ChatServiceResponse(content=ai_content, content_type="text")

    except Exception as e:
        print(f"[Agent Error] {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"AI Agent 실행 실패: {e}")
