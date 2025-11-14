from pydantic import BaseModel
from typing import List


class ProfileSchema(BaseModel):
    name: str
    role: str
    summary: str
    strong_languages: List[str]
    strong_fields: List[str]
    activity_level: str
