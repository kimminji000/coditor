from fastapi import HTTPException
import requests
from app.config.settings import GPT_URL, CLAUDE_URL, GMS_API_KEY


def call_gpt(prompt: str, model: str, max_tokens: int = 500) -> str:
    """
    GPT API 호출
    """
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {GMS_API_KEY}",
    }

    payload = {
        "model": model,
        "max_tokens": max_tokens,
        "messages": [
            {"role": "developer", "content": "Answer in Korean"},
            {"role": "user", "content": prompt},
        ],
    }

    try:
        # GMS 호출
        response = requests.post(
            f"{GPT_URL}/chat/completions", headers=headers, json=payload
        )
        response.raise_for_status()
        data = response.json()

        # GPT 응답 추출
        choices = data.get("choices", [])
        return choices[0]["message"]["content"] if choices else "응답 없음"

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"[GPT 호출 실패] {e}")


def call_claude(prompt: str, model: str, max_tokens: int = 500) -> str:
    """
    Claude API 호출
    """
    headers = {
        "Content-Type": "application/json",
        "x-api-key": GMS_API_KEY,
        "anthropic-version": "2023-06-01",
    }

    payload = {
        "model": model,
        "max_tokens": max_tokens,
        "messages": [{"role": "user", "content": prompt}],
    }

    try:
        # GMS 호출
        response = requests.post(
            f"{CLAUDE_URL}/messages", headers=headers, json=payload
        )
        response.raise_for_status()
        data = response.json()

        # Claude 응답 추출
        content = data.get("content", [])
        return content[0].get("text", "응답 없음") if content else "응답 없음"

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"[Claude 호출 실패] {e}")
