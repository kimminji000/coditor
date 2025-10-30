from qdrant_client import QdrantClient, models
from app.config.settings import QDRANT_URL, QDRANT_API_KEY

COLLECTION_NAME = "projects"

qdrant = QdrantClient(url=QDRANT_URL, api_key=QDRANT_API_KEY)


def ensure_collection_exists():
    try:
        collections = [c.name for c in qdrant.get_collections().collections]
        if COLLECTION_NAME not in collections:
            qdrant.create_collection(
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


def save_to_qdrant(project_uuid: str, vector: list[float]):
    try:
        qdrant.upsert(
            collection_name=COLLECTION_NAME,
            points=[models.PointStruct(id=project_uuid, vector=vector, payload=None)],
        )
        print(f"Qdrant 저장 완료: {project_uuid}")
    except Exception as e:
        print(f"Qdrant 저장 실패: {project_uuid} - {e}")
        raise
