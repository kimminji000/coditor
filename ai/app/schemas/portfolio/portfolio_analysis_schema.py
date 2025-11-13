from typing import List
from pydantic import BaseModel


class RoleScoreSchema(BaseModel):
    backend: int
    frontend: int
    ai: int
    devops: int


class ContributionSchema(BaseModel):
    score: int
    level: str


class DifficultySchema(BaseModel):
    score: int
    level: str


class ActivitySchema(BaseModel):
    commit_density: float
    active_days: int
    score: int


class AnalysisSchema(BaseModel):
    role: str
    role_scores: RoleScoreSchema

    contribution: ContributionSchema
    difficulty: DifficultySchema
    activity: ActivitySchema

    major_languages: List[str]
    major_directories: List[str]
    major_file_types: List[str]

    tech_summary: List[str]
