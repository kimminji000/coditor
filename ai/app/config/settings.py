import os
from dotenv import load_dotenv

load_dotenv()

SPRING_BASE_URL = os.getenv("SPRING_BASE_URL")

QDRANT_URL = os.getenv("QDRANT_URL")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")

GMS_URL = os.getenv("GMS_URL")
GMS_API_KEY = os.getenv("GMS_API_KEY")
LLM_MODEL = os.getenv("LLM_MODEL")
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL")
