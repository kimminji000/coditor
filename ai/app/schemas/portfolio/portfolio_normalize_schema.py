from typing import List, Dict, Tuple, Optional
from pydantic import BaseModel


class PeriodSchema(BaseModel):
    start: Optional[str]
    end: Optional[str]
    days: int


class DiffStatsSchema(BaseModel):
    additions: int
    deletions: int
    net_changes: int


class NormalizedRepoSchema(BaseModel):
    repo_name: Optional[str]
    description: Optional[str]

    created_at: Optional[str]
    updated_at: Optional[str]

    repo_period: PeriodSchema

    languages: Dict[str, int]

    commit_count: int
    commit_messages: List[str]
    commit_period: PeriodSchema

    top_directories: List[Tuple[str, int]]
    file_types: List[Tuple[str, int]]

    diff_stats: DiffStatsSchema

    issue_count: int
    pr_count: int

    contributors: int

    readme_length: int
    readme_keywords: List[str]
