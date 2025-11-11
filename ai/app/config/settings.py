import os
from dotenv import load_dotenv

load_dotenv()

SPRING_BASE_URL = os.getenv("SPRING_BASE_URL")

QDRANT_URL = os.getenv("QDRANT_URL")

GPT_URL = os.getenv("GPT_URL")
CLAUDE_URL = os.getenv("CLAUDE_URL")
GMS_API_KEY = os.getenv("GMS_API_KEY")
FEEDBACK_MODEL = os.getenv("FEEDBACK_MODEL")
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL")
TAG_MODEL = os.getenv("TAG_MODEL")
PROJECT_ANALYSIS_MODEL = os.getenv("PROJECT_ANALYSIS_MODEL")

GITHUB_API = os.getenv("GITHUB_API")
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")
