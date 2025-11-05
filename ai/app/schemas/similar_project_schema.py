from pydantic import BaseModel
from typing import List


class SimilarItem(BaseModel):
    uuid: str
    similarity: float


class SimilarProjectsResponse(BaseModel):
    base_project: str
    similar_projects: List[SimilarItem]
