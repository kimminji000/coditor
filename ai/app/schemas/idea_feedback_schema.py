from pydantic import BaseModel
from typing import List, Optional


class IdeaRequest(BaseModel):
    title: Optional[str] = None
    description: str


class IdeaFeedbackResponse(BaseModel):
    title: str
    strengths: List[str]
    weaknesses: List[str]
    recommendations: List[str]
    potential_tech_stack: List[str]
    overall_score: int
