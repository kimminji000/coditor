import json
from typing import List
from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage
from app.config.settings import GPT_URL, GMS_API_KEY, PORTFOLIO_MODEL
from app.schemas.portfolio.portfolio_schema import ProjectSchema


def pick_top3_repos(projects: List[ProjectSchema]) -> list:
    """
    포트폴리오에 넣을 상위 3개 프로젝트 선정
    """
    projects_json = [json.loads(p.json()) for p in projects]

    prompt = f"""
아래는 사용자의 전체 GitHub 저장소 요약 목록입니다.
이 중 포트폴리오에 포함할 가치가 있는 저장소들만 선택하세요.

주의사항:
- 반드시 3개를 채울 필요는 없습니다.
- 가치가 낮은 저장소는 제외하세요.

입력 데이터:
{json.dumps(projects_json, ensure_ascii=False)}

출력 형식(JSON만 출력):
{{
    "top3": ["repo_name1", "repo_name2", "repo_name3"]
}}
"""

    llm = ChatOpenAI(
        base_url=f"{GPT_URL}/",
        api_key=GMS_API_KEY,
        model=PORTFOLIO_MODEL,
    )

    try:
        response = llm.invoke([HumanMessage(content=prompt)])
        parsed = json.loads(response.content)
        top3 = parsed.get("top3", [])

        if isinstance(top3, list) and len(top3) > 0:
            return top3

    except:
        pass

    # --- fallback: 커밋수 기준 상위 3개 ----
    sorted_repos = sorted(
        projects, key=lambda x: getattr(x, "commit_count", 0), reverse=True
    )
    fallback_top3 = [r.repo_name for r in sorted_repos[:3]]
    return fallback_top3
