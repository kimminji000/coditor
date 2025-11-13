from pydantic import BaseModel, Field
from typing import Optional


class QueryExtractionResult(BaseModel):
    """LLM이 자연어에서 추출한 GitHub 검색 쿼리"""

    query: str = Field(
        ...,
        description="GitHub API에 사용할 검색 쿼리 (예: 'react spring boot', 'python machine learning in:readme')",
    )
    reasoning: Optional[str] = Field(
        default=None,
        description="쿼리를 이렇게 추출한 이유 (디버깅용)",
    )


class GitHubSearchRequest(BaseModel):
    """프론트에서 받는 자연어 검색 요청"""

    user_query: str = Field(
        ...,
        description="사용자가 입력한 자연어 검색 쿼리 (예: 'React와 Spring Boot를 사용한 프로젝트 찾아줘')",
    )
    page: int = Field(default=1, ge=1, description="페이지 번호")
    per_page: int = Field(default=10, ge=1, le=100, description="페이지당 결과 수")


class GitHubRepository(BaseModel):
    """GitHub 저장소 정보"""

    name: str
    full_name: str
    description: Optional[str]
    html_url: str
    stargazers_count: int
    language: Optional[str]
    topics: list[str] = []
    created_at: str
    updated_at: str


class GitHubSearchResponse(BaseModel):
    """GitHub 검색 결과 응답"""

    original_query: str = Field(..., description="사용자 원본 쿼리")
    extracted_query: str = Field(..., description="LLM이 추출한 GitHub 검색 쿼리")
    total_count: int = Field(..., description="전체 검색 결과 수")
    repositories: list[GitHubRepository] = Field(..., description="검색된 저장소 목록")
