from typing import List, Dict, Optional
from pydantic import BaseModel


class GitHubRepo(BaseModel):
    id: int
    name: str
    full_name: str
    private: bool
    description: Optional[str]
    html_url: str
    created_at: str
    updated_at: str
    pushed_at: str
    stargazers_count: int
    forks_count: int
    open_issues_count: int
    language: Optional[str]


class GitHubCommit(BaseModel):
    sha: str
    commit: dict
    author: Optional[dict]
    html_url: Optional[str]
    files: Optional[List[dict]]


class GitHubIssue(BaseModel):
    id: int
    number: int
    title: str
    state: str
    created_at: str
    closed_at: Optional[str]
    pull_request: Optional[dict]  # ← 존재하면 PR
    url: str

    @property
    def is_pull_request(self):
        return self.pull_request is not None

    model_config = {"extra": "ignore"}  # 가장 중요


class GitHubPullRequest(BaseModel):
    id: int
    number: int
    title: str
    state: str
    created_at: str
    merged_at: Optional[str]
    url: str


class GitHubContributor(BaseModel):
    login: str
    contributions: int


class GitHubRepoBundle(BaseModel):
    """
    하나의 레포에 대해 분석에 쓸 모든 원시 데이터 묶음
    """

    repo: GitHubRepo
    commits: List[GitHubCommit]
    issues: List[GitHubIssue]
    pull_requests: List[GitHubPullRequest]
    readme: Optional[str]
    contributors: List[GitHubContributor]
