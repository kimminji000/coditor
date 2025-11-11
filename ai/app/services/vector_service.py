from qdrant_client import QdrantClient, models
from app.config.settings import QDRANT_URL

COLLECTION_NAME = "projects"

qdrant_client = QdrantClient(url=QDRANT_URL)


def ensure_collection_exists():
    try:
        collections = [c.name for c in qdrant_client.get_collections().collections]
        if COLLECTION_NAME not in collections:
            qdrant_client.create_collection(
                collection_name=COLLECTION_NAME,
                vectors_config=models.VectorParams(
                    size=1536, distance=models.Distance.COSINE
                ),
            )
            print(f"Qdrant 컬렉션 생성 완료: {COLLECTION_NAME}")
        else:
            print(f"Qdrant 컬렉션 이미 존재: {COLLECTION_NAME}")

    except Exception as e:
        print(f"Qdrant 컬렉션 생성 확인 실패: {e}")
        raise


def save_to_qdrant(project_uuid: str, vector: list[float], repo_url: str):
    try:
        qdrant_client.upsert(
            collection_name=COLLECTION_NAME,
            points=[
                models.PointStruct(
                    id=project_uuid, vector=vector, payload={"url": repo_url}
                )
            ],
        )
        print(f"Qdrant 저장 완료: {project_uuid}")

    except Exception as e:
        print(f"Qdrant 저장 실패: {project_uuid} - {e}")
        raise


def already_exists(repo_url: str) -> bool:
    """
    Qdrant에서 동일 GitHub URL 존재 여부 확인
    """

    try:
        result, _ = qdrant_client.scroll(
            collection_name=COLLECTION_NAME,
            scroll_filter={"must": [{"key": "url", "match": {"value": repo_url}}]},
            limit=1,
        )
        return len(result) > 0

    except Exception as e:
        print(f"중복 검사 실패: {e}")
        return False
