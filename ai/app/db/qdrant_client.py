import os
from dotenv import load_dotenv
from qdrant_client import QdrantClient

load_dotenv()


def get_qdrant_client():
    try:
        qdrant_client = QdrantClient(
            url=os.getenv("QDRANT_URL"),
            api_key=os.getenv("QDRANT_API_KEY")
        )

        qdrant_client.get_collections()
        print("Qdrant connection successful!")
        return qdrant_client
    except Exception as e:
        print("Qdrant connection failed:", e)
        return None
