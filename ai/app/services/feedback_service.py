import requests
from app.config.settings import CLAUDE_URL, GMS_API_KEY, FEEDBACK_MODEL


def generate_feedback_with_llm(idea: dict, projects: list[dict]) -> str:
    """
    LLM에 아이디어와 유사 프로젝트 정보를 전달해 피드백 생성
    """
    prompt = build_prompt(idea, projects)

    headers = {
        "Content-Type": "application/json",
        "x-api-key": GMS_API_KEY,
        "anthropic-version": "2023-06-01",
    }

    data = {
        "model": FEEDBACK_MODEL,
        "max_tokens": 500,
        "messages": [{"role": "user", "content": prompt}],
    }

    try:
        # GMS 호출
        response = requests.post(f"{CLAUDE_URL}/messages", headers=headers, json=data)
        response.raise_for_status()
        result = response.json()

        # Claude 응답 추출
        content = result.get("content", [])
        return (
            content[0].get("text", "피드백 생성 실패")
            if content
            else "피드백 생성 실패"
        )
    except Exception as e:
        return f"LLM 호출 실패: {e}"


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
