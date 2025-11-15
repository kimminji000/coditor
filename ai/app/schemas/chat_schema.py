from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
import uuid

class ConfigDict:
    from_attributes = True

class MessageRequest(BaseModel):
    """채팅 메시지 전송용 (content, user_info만 포함)"""
    content: str = Field(..., min_length=1)
    user_info: Optional[str] = None

class ChatMessageResponse(BaseModel):
    """채팅 메시지 응답"""
    uuid: uuid.UUID
    session_uuid: uuid.UUID
    role: str # 'user' or 'ai'
    content: str
    metadata_json: Optional[dict] = None
    created_at: datetime

    class Config(ConfigDict):
        pass

class ChatSessionResponse(BaseModel):
    """채팅방(세션) 정보 응답"""
    uuid: uuid.UUID
    user_uuid: uuid.UUID
    title: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config(ConfigDict):
        pass

class ChatSessionDetailResponse(BaseModel):
    """특정 채팅방 상세 정보 (세션 정보 + 메시지 목록)"""
    session: ChatSessionResponse
    messages: List[ChatMessageResponse]

    class Config(ConfigDict):
        pass

class NewChatResponse(BaseModel):
    """새 채팅방 생성 응답 (세션 정보 + AI의 첫 메시지)"""
    session: ChatSessionResponse
    ai_first_message: ChatMessageResponse