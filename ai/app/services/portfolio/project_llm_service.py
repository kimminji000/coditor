from typing import Dict, Any
from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage
import json
from app.schemas.portfolio.portfolio_normalize_schema import NormalizedRepoSchema
from app.schemas.portfolio.portfolio_analysis_schema import AnalysisSchema
from app.config.settings import GPT_URL, GMS_API_KEY, PORTFOLIO_MODEL


def _build_prompt(normalized: NormalizedRepoSchema, analysis: AnalysisSchema) -> str:
    """
    LLM 요청 프롬프트 생성
    """

    prompt = f"""
다음은 GitHub 프로젝트 데이터를 기반으로 한 분석 정보이다. 
이 정보를 바탕으로 포트폴리오용 프로젝트 상세 설명을 생성하라.
출력은 반드시 JSON 형식으로 하되, 주석 없이 깔끔한 JSON만 출력하라.

[프로젝트 기본 정보]
- Repository: {normalized.repo_name}
- Description: {normalized.description}

[언어 분석]
- Languages: {normalized.languages}

[커밋 정보]
- Commit Count: {normalized.commit_count}
- Commit Active Days: {analysis.activity.active_days}
- Commit Density: {analysis.activity.commit_density}

[기여도]
- Contribution Score: {analysis.contribution.score}
- Contribution Level: {analysis.contribution.level}

[역할 분석]
- Primary Role: {analysis.role}
- Role Scores: {analysis.role_scores}

[파일 구조 기반 역할 근거]
- Major Directories: {analysis.major_directories}
- Major File Types: {analysis.major_file_types}

[Diff 변경량]
- Additions: {normalized.diff_stats.additions}
- Deletions: {normalized.diff_stats.deletions}
- Net Changes: {normalized.diff_stats.net_changes}

[README 분석]
- Length: {normalized.readme_length}
- Keywords: {normalized.readme_keywords}

[요구 출력 형식]
아래 JSON 스키마에 맞춰 생성하라:

{{
    "title": "",
    "summary": "",
    "tech_stack_summary": [],
    "contribution_highlights": [],
    "responsibilities": [],
    "troubleshooting": [
        {{
            "problem": "",
            "analysis": "",
            "solution": "",
            "result": ""
        }}
    ],
    "achievements": [],
    "learning_points": []
}}

주의사항:
- 존재하지 않는 내용을 꾸며내지 말고 실제 데이터를 기반으로 서술하라.
- 기여도, 역할, 언어 비율을 바탕으로 설득력 있는 기술 스택 및 역할 설명을 생성하라.
- troubleshooting은 실제 커밋 메시지/변경량/디렉토리 기반으로 유추하되, 무리한 가정은 하지 말라.
- 너무 길게 쓰지 말고, 포트폴리오 제출용으로 간결하고 명확하게 작성하라.
"""

    return prompt


llm = ChatOpenAI(base_url=f"{GPT_URL}/", api_key=GMS_API_KEY, model=PORTFOLIO_MODEL)


def run_portfolio_llm_analysis(
    normalized: NormalizedRepoSchema, analysis: AnalysisSchema
) -> Dict[str, Any]:
    """
    정규화 + 분석 데이터를 바탕으로 자연어 포트폴리오 정보를 생성
    """
    prompt = _build_prompt(normalized, analysis)

    messages = [HumanMessage(content=prompt)]
    response = llm.invoke(messages)

    try:

        result = json.loads(response.content)
        return result
    except Exception:
        return {
            "title": normalized.repo_name or "",
            "summary": normalized.description or "",
            "tech_stack_summary": analysis.tech_summary,
            "contribution_highlights": [],
            "responsibilities": [],
            "troubleshooting": [],
            "achievements": [],
            "learning_points": [],
        }
