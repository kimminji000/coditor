import os
from langchain_core.prompts import PromptTemplate
from langchain_openai import ChatOpenAI
from fastapi import HTTPException
from app.schemas.github_search_schema import (
    QueryExtractionResult,
    GitHubSearchResponse,
    GitHubRepository,
)
from app.services import github_service
from app.config.settings import GPT_URL, GMS_API_KEY, QUERY_EXTRACT_MODEL


# LLM 초기화 (structured output으로 쿼리 추출)
llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=QUERY_EXTRACT_MODEL,
).with_structured_output(QueryExtractionResult)


def extract_github_query(user_query: str) -> QueryExtractionResult:
    """
    자연어 사용자 입력에서 GitHub 검색 쿼리를 추출
    """
    try:
        # 프롬프트 로드
        base_dir = os.path.dirname(os.path.dirname(__file__))
        prompt_path = os.path.join(base_dir, "prompts", "github_query_extraction_prompt.txt")

        with open(prompt_path, "r", encoding="utf-8") as f:
            base_prompt = f.read()

        # PromptTemplate 생성
        prompt = PromptTemplate(
            input_variables=["user_query"],
            template=base_prompt,
        )

        # LLM 호출
        chain = prompt | llm
        result = chain.invoke({"user_query": user_query})

        return result

    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"쿼리 추출 중 오류 발생: {str(e)}"
        )


def search_github_repositories(
    user_query: str, page: int = 1, per_page: int = 10
) -> GitHubSearchResponse:
    """
    자연어 입력 → GitHub 쿼리 추출 → GitHub API 검색 → 결과 반환
    """
    try:
        # 1. LLM으로 검색 쿼리 추출
        extraction_result = extract_github_query(user_query)
        github_query = extraction_result.query

        print(f"원본 쿼리: {user_query}")
        print(f"추출된 GitHub 쿼리: {github_query}")
        if extraction_result.reasoning:
            print(f"추출 이유: {extraction_result.reasoning}")

        # 2. GitHub API로 검색
        repositories = github_service.search_repositories(
            query=github_query, page=page, per_page=per_page
        )

        if not repositories:
            return GitHubSearchResponse(
                original_query=user_query,
                extracted_query=github_query,
                total_count=0,
                repositories=[],
            )

        # 3. 결과를 스키마에 맞게 변환
        repo_list = []
        for repo in repositories:
            repo_data = GitHubRepository(
                name=repo.get("name", ""),
                full_name=repo.get("full_name", ""),
                description=repo.get("description"),
                html_url=repo.get("html_url", ""),
                stargazers_count=repo.get("stargazers_count", 0),
                language=repo.get("language"),
                topics=repo.get("topics", []),
                created_at=repo.get("created_at", ""),
                updated_at=repo.get("updated_at", ""),
            )
            repo_list.append(repo_data)

        return GitHubSearchResponse(
            original_query=user_query,
            extracted_query=github_query,
            total_count=len(repo_list),
            repositories=repo_list,
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"GitHub 검색 중 오류 발생: {str(e)}"
        )
