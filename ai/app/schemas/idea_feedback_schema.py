from pydantic import BaseModel, Field
from typing import List, Optional


class IdeaRequest(BaseModel):
    title: Optional[str] = None
    description: str


class MatchingPoint(BaseModel):
    pointDescription: str


class SimilarProject(BaseModel):
    projectUuid: str
    similarity: float
    matchingPoints: List[MatchingPoint]


class ReferenceProject(BaseModel):
    projectUuid: str


class TechDifferentiationItem(BaseModel):
    description: str


class TechDifferentiations(BaseModel):
    CORE: List[TechDifferentiationItem]
    AI: List[TechDifferentiationItem]
    referenceProjects: List[ReferenceProject]


class ExpansionDirection(BaseModel):
    name: str
    description: str
    referenceProjects: List[ReferenceProject]


class LimitationItem(BaseModel):
    limitation: str
    description: str
    improvement: str
    referenceProjects: List[ReferenceProject]


class AiAnalysis(BaseModel):
    techDifferentiations: TechDifferentiations
    expansionDirections: List[ExpansionDirection]
    limitations: List[LimitationItem]


class Idea(BaseModel):
    title: str
    description: str
    aiSummary: str = Field(..., max_length=500)


class IdeaFeedbackResponse(BaseModel):
    idea: Idea
    similarProjects: List[SimilarProject]
    aiAnalysis: AiAnalysis
