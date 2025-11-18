from typing import Annotated, Sequence, TypedDict, Optional
from langchain_core.messages import BaseMessage
from langgraph.graph.message import add_messages
from qdrant_client import QdrantClient

class AgentState(TypedDict):
    """에이전트의 상태를 정의합니다."""

    messages: Annotated[Sequence[BaseMessage], add_messages]
    user_info: str
    user_uuid: str
    qdrant_client: Optional[QdrantClient] # Qdrant 클라이언트 필드
