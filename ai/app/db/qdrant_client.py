from qdrant_client import QdrantClient
from app.config.settings import QDRANT_URL, QDRANT_PORT, QDRANT_API_KEY


def get_qdrant_client():
    try:
        qdrant_client = QdrantClient(
            url=f"http://{QDRANT_URL}:{QDRANT_PORT}", api_key=QDRANT_API_KEY
        )

        qdrant_client.get_collections()
        print("Qdrant connection successful!")
        return qdrant_client
    except Exception as e:
        print("Qdrant connection failed:", e)
        return None
