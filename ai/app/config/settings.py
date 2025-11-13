import os
from dotenv import load_dotenv

load_dotenv()

SPRING_BASE_URL = os.getenv("SPRING_BASE_URL")

QDRANT_URL = os.getenv("QDRANT_URL")

GMS_API_KEY = os.getenv("GMS_API_KEY")
GPT_URL = os.getenv("GPT_URL")
CLAUDE_URL = os.getenv("CLAUDE_URL")
GEMINI_URL = os.getenv("GEMINI_URL")

FEEDBACK_MODEL = os.getenv("FEEDBACK_MODEL")
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL")
TAG_MODEL = os.getenv("TAG_MODEL")
PROJECT_ANALYSIS_MODEL = os.getenv("PROJECT_ANALYSIS_MODEL")
CHAT_MODEL = os.getenv("CHAT_MODEL")

GITHUB_API = os.getenv("GITHUB_API")
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")
HEADERS = {}
if GITHUB_TOKEN:
    HEADERS = {
        "Authorization": f"Bearer {GITHUB_TOKEN}",
        "Accept": "application/vnd.github.v3+json",
    }
else:
    print("CRITICAL_ERROR: GITHUB_TOKEN이 .env 파일에 설정되지 않았습니다.")
