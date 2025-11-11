import json
from fastapi import HTTPException
from app.config.settings import CLAUDE_URL, FEEDBACK_MODEL
from app.services.llm_service import call_claude


def generate_feedback_with_llm(idea: dict, projects: list[dict]) -> dict:
    """
    LLM에 아이디어와 유사 프로젝트 정보를 전달해 피드백 생성
    """

    prompt = build_prompt(idea, projects)

    raw_response = call_claude(prompt, FEEDBACK_MODEL, f"{CLAUDE_URL}/messages")

    # JSON 파싱
    try:
        parsed = json.loads(raw_response)
        return parsed
    except json.JSONDecodeError as e:
        raise HTTPException(
            status_code=500,
            detail=f"[JSON 파싱 실패] 응답이 올바른 JSON 형식이 아닙니다: {e}",
        )


def build_prompt(idea: dict, projects: list[dict]) -> str:
    """
    아이디어 + 유사 프로젝트 리스트를 LLM이 이해하기 쉽게 포맷팅
    """

    formatted_projects = "\n\n".join(
        [
            f"- {p.get('title')} ({p.get('track')})\n  요약: {p.get('summary')}\n  주요 특징: {', '.join(p.get('character', []))}"
            for p in projects
        ]
    )

    prompt = f"""
다음은 사용자가 제시한 새로운 아이디어입니다:
제목: {idea['title']}
설명: {idea['description']}

다음은 이와 유사한 기존 프로젝트들입니다:
{formatted_projects}

위 정보를 바탕으로 다음을 분석해주세요:
"""

    return prompt
