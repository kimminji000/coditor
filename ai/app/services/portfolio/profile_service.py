from typing import List
from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage

from app.schemas.portfolio.portfolio_analysis_schema import AnalysisSchema
from app.config.settings import GPT_URL, GMS_API_KEY, PORTFOLIO_MODEL
from app.schemas.portfolio.portfolio_schema import ProfileSchema


def _deduce_primary_role(analyses: List[AnalysisSchema]) -> str:
    """여러 프로젝트의 역할 점수를 종합해서 대표 역할을 선택"""
    total = {"backend": 0, "frontend": 0, "ai": 0, "devops": 0}

    for a in analyses:
        total["backend"] += a.role_scores.backend
        total["frontend"] += a.role_scores.frontend
        total["ai"] += a.role_scores.ai
        total["devops"] += a.role_scores.devops

    # 점수가 가장 높은 역할이 대표 역할
    primary = max(total.items(), key=lambda x: x[1])[0]

    mapping = {
        "backend": "백엔드 개발자",
        "frontend": "프론트엔드 개발자",
        "ai": "AI 엔지니어",
        "devops": "DevOps 엔지니어",
    }
    return mapping.get(primary, "소프트웨어 엔지니어")


def _deduce_strong_languages(analyses: List[AnalysisSchema]) -> List[str]:
    """가장 많이 등장한 언어를 상위 3개 추출"""
    from collections import Counter

    counter = Counter()
    for a in analyses:
        for lang in a.major_languages:
            counter[lang.lower()] += 1

    return [lang for lang, _ in counter.most_common(3)]


def _deduce_strong_fields(analyses: List[AnalysisSchema]) -> List[str]:
    """강점 영역 추론 (backend/ai/devops 등)"""
    from collections import Counter

    cnt = Counter(a.role for a in analyses)

    mapper = {
        "backend": "Backend 개발",
        "frontend": "Frontend 개발",
        "ai": "AI/ML",
        "devops": "DevOps / Infra",
    }

    return [mapper.get(role, role) for role, _ in cnt.most_common(3)]


def _deduce_activity_level(analyses: List[AnalysisSchema]) -> str:
    """커밋 활동 패턴 기반 사용자 레벨 추정"""
    density = sum(a.activity.score for a in analyses)

    if density > 1000:
        return "매우 적극적인 개발자"
    elif density > 400:
        return "활발한 개발자"
    else:
        return "꾸준히 성장하는 개발자"


def _build_profile_prompt(
    name: str, role: str, languages: List[str], fields: List[str], level: str
) -> str:
    """LLM에게 사용자 프로필 소개문 요청."""
    return f"""
당신은 뛰어난 기술 이력 문서 작성 시스템입니다.
아래 개발자의 GitHub 전체 활동을 기반으로 포트폴리오용 프로필 소개문을 생성하세요.

[사용자 정보]
- 이름: {name}
- 대표 역할: {role}
- 강한 언어: {languages}
- 강점 분야: {fields}
- 개발 활동 수준: {level}

요구사항:
- 3~4문장으로 작성
- 직군에 맞게 자연스럽고 전문적으로 작성
- 너무 과장하지 말고 진짜 GitHub 활동 기반으로 작성

출력 형식(JSON):
{{
    "name": "",
    "role": "",
    "summary": "",
    "strong_languages": [],
    "strong_fields": [],
    "activity_level": ""
}}
"""


llm = ChatOpenAI(base_url=f"{GPT_URL}/", api_key=GMS_API_KEY, model=PORTFOLIO_MODEL)


def build_user_profile(user_name: str, analyses: List[AnalysisSchema]) -> ProfileSchema:
    """
    여러 프로젝트 분석 결과 → 사용자 전체 프로필 생성
    """

    role = _deduce_primary_role(analyses)
    languages = _deduce_strong_languages(analyses)
    fields = _deduce_strong_fields(analyses)
    level = _deduce_activity_level(analyses)

    prompt = _build_profile_prompt(user_name, role, languages, fields, level)

    response = llm.invoke([HumanMessage(content=prompt)])

    import json

    try:
        data = json.loads(response.content)
    except:
        # LLM이 JSON 실패하면 fallback
        data = {
            "name": user_name,
            "role": role,
            "summary": f"{role}로서 {','.join(languages)}를 중심으로 활동하며 꾸준히 성장하는 개발자입니다.",
            "strong_languages": languages,
            "strong_fields": fields,
            "activity_level": level,
        }

    return ProfileSchema(**data)
