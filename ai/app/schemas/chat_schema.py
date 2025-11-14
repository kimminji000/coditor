from pydantic import BaseModel
from typing import Optional

class ChatRequest(BaseModel):
    session_id: str
    content: str
    user_info: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
