from fastapi import APIRouter, HTTPException
from app.schemas.github_search_schema import GitHubSearchRequest, GitHubSearchResponse
from app.services.github_search_service import search_github_repositories

router = APIRouter(prefix="/github", tags=["GitHub Search"])


@router.post("/search", response_model=GitHubSearchResponse)
def search_repositories(request: GitHubSearchRequest):
    """
    자연어 입력으로 GitHub 저장소 검색

    사용자의 자연어 질문을 LLM이 분석하여 GitHub 검색 쿼리로 변환하고,
    GitHub API를 통해 저장소를 검색한 결과를 반환합니다.

    예시 요청:
    ```json
    {
        "user_query": "React와 TypeScript로 만든 투두리스트 앱 찾아줘",
        "page": 1,
        "per_page": 10
    }
    ```
    """
    if not request.user_query or not request.user_query.strip():
        raise HTTPException(status_code=400, detail="user_query 필드가 비어있습니다.")

    try:
        result = search_github_repositories(
            user_query=request.user_query,
            page=request.page,
            per_page=request.per_page,
        )
        return result

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"검색 실패: {str(e)}")
