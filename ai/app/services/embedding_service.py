import requests
from app.config.settings import GMS_URL, GMS_API_KEY, EMBEDDING_MODEL

EMBEDDING_URL = f"{GMS_URL}/embeddings"


def create_embedding(text: str) -> list[float]:
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {GMS_API_KEY}"
    }
    data = {
        "model": EMBEDDING_MODEL,
        "input": text
    }

    try:
        response = requests.post(EMBEDDING_URL, headers=headers, json=data)
        response.raise_for_status()
        result = response.json()
        return result["data"][0]["embedding"]
    except Exception as e:
        print(f"GMS 임베딩 생성 실패: {e}")
        raise
