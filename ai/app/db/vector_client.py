from qdrant_client import QdrantClient
from app.config.settings import QDRANT_URL
from app.services.vector_service import ensure_collection_exists


def get_qdrant_client():
    try:
        qdrant_client = QdrantClient(url=QDRANT_URL)

        ensure_collection_exists()

        qdrant_client.get_collections()
        print("🗄️  Qdrant 연결 성공!")
        return qdrant_client
    except Exception as e:
        print("❌  Qdrant 연결 실패...:", e)
        return None
