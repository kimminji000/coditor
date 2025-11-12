from fastapi import HTTPException
import requests
from app.config.settings import GMS_API_KEY, CLAUDE_URL, GEMINI_URL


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


def call_gemini(prompt: str, model: str) -> str:
    """GEMINI API 호출"""
    headers = {"Content-Type": "application/json"}

    payload = {"contents": [{"parts": [{"text": prompt}]}]}

    try:
        # GMS 호출
        response = requests.post(
            f"{GEMINI_URL}/models/{model}:generateContent?key={GMS_API_KEY}",
            headers=headers,
            json=payload,
        )
        response.raise_for_status()
        data = response.json()

        # GEMINI 응답 추출
        return data["candidates"][0]["content"]["parts"][0]["text"]

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"[Gemini 호출 실패] {e}")
