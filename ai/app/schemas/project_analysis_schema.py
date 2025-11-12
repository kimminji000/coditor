from typing import List, Dict
from pydantic import BaseModel


class TechTags(BaseModel):
    FE: List[str]
    BE: List[str]
    DB: List[str]
    AI_ML: List[str]
    Mobile: List[str]
    Infra_DevOps: List[str]
    IoT_Hardware: List[str]
    Tool: List[str]
    Etc: List[str]


class ProjectFeature(BaseModel):
    name: str
    description: str
    tech_tags: List[str]
    tech_description: str


class ProjectTags(BaseModel):
    domain: List[str]
    feature: List[str]
    tech: TechTags


class ProjectAnalysisResult(BaseModel):
    title: str
    summary: str
    description: str
    planning_background: str
    project_features: List[ProjectFeature]
    characteristics: List[str]
    link: str
    target: str
    limitation: str
    extensibility: str
    tags: ProjectTags
