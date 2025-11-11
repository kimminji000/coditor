from fastapi import HTTPException
import requests
from app.config.settings import GPT_URL, GMS_API_KEY, EMBEDDING_MODEL


def create_embedding(input: str) -> list[float]:
    """
    GPT Embedding API 호출
    """

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {GMS_API_KEY}",
    }

    data = {"model": EMBEDDING_MODEL, "input": input}

    try:
        # GMS 호출
        response = requests.post(f"{GPT_URL}/embeddings", headers=headers, json=data)
        response.raise_for_status()
        result = response.json()

        # GPT 응답 추출
        return result["data"][0]["embedding"]

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"[GPT 호출 실패] {e}")
