from qdrant_client import QdrantClient
from app.config.settings import QDRANT_URL


def get_qdrant_client():
    try:
        qdrant_client = QdrantClient(url=QDRANT_URL)

        qdrant_client.get_collections()
        print("Qdrant connection successful!")
        return qdrant_client
    except Exception as e:
        print("Qdrant connection failed:", e)
        return None
