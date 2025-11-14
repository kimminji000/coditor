from pydantic import BaseModel
from typing import Optional

class ChatRequest(BaseModel):
    session_id: str
    content: str
    user_info: Optional[str] = None
    user_uuid: Optional[str] = None # [추가] 깃허브 토큰 접근용 UUID

class ChatResponse(BaseModel):
    content: str
    content_type: str = "text"
