import os
from dotenv import load_dotenv
from qdrant_client import QdrantClient

load_dotenv()


def get_qdrant_client():
    try:
        # QDRANT_URL 또는 QDRANT_HOST/PORT 환경변수 지원
        qdrant_url = os.getenv("QDRANT_URL")
        if not qdrant_url:
            qdrant_host = os.getenv("QDRANT_HOST", "localhost")
            qdrant_port = os.getenv("QDRANT_PORT", "6333")
            qdrant_url = f"http://{qdrant_host}:{qdrant_port}"

        qdrant_client = QdrantClient(
            url=qdrant_url,
            api_key=os.getenv("QDRANT_API_KEY")
        )

        qdrant_client.get_collections()
        print("Qdrant connection successful!")
        return qdrant_client
    except Exception as e:
        print("Qdrant connection failed:", e)
        return None
