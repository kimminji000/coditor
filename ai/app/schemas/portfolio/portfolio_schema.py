from pydantic import BaseModel
from typing import List, Optional


# Troubleshooting
class TroubleshootingItem(BaseModel):
    problem: str
    analysis: str
    solution: str
    result: str


# Project Period
class ProjectPeriod(BaseModel):
    start_date: Optional[str]
    end_date: Optional[str]


# Team Information
class ProjectTeam(BaseModel):
    members: int
    role: str


# Project Contribution
class ProjectContribution(BaseModel):
    rate: int
    highlights: List[str]


# Project Tech Stack
class ProjectTechStack(BaseModel):
    languages: List[str]
    frameworks: List[str]
    databases: List[str]
    devops: List[str]


# Project
class ProjectSchema(BaseModel):
    title: str
    summary: str
    period: ProjectPeriod
    team: ProjectTeam
    contribution: ProjectContribution
    tech_stack: ProjectTechStack
    responsibilities: List[str]
    troubleshooting: List[TroubleshootingItem]
    achievements: List[str]
    learning_points: List[str]


# Profile
class ProfileSchema(BaseModel):
    name: str
    role: str
    summary: str
    strong_languages: List[str]
    strong_fields: List[str]
    activity_level: str


# Skill
class SkillSchema(BaseModel):
    name: str
    category: str
    level: int  # 1~5
    experience_years: float
    frequency: str  # daily / weekly / monthly
    confidence: str  # high / medium / low
    project_refs: List[str]
    description: str


# Portfolio
class PortfolioSchema(BaseModel):
    profile: ProfileSchema
    skills: List[SkillSchema]
    projects: List[ProjectSchema]
