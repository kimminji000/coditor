import os
from pathlib import Path
from dotenv import load_dotenv

# .env 파일 경로를 명시적으로 지정
env_path = Path(__file__).resolve().parent.parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

SPRING_BASE_URL = os.getenv("SPRING_BASE_URL")

QDRANT_URL = os.getenv("QDRANT_URL")

GMS_API_KEY = os.getenv("GMS_API_KEY")
GPT_URL = os.getenv("GPT_URL")
CLAUDE_URL = os.getenv("CLAUDE_URL")
GEMINI_URL = os.getenv("GEMINI_URL")

EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL")
TAG_MODEL = os.getenv("TAG_MODEL")
PROJECT_ANALYSIS_MODEL = os.getenv("PROJECT_ANALYSIS_MODEL")
USER_ANALYSIS_MODEL = os.getenv("USER_ANALYSIS_MODEL")
QUERY_EXTRACT_MODEL = os.getenv("QUERY_EXTRACT_MODEL")
CHAT_MODEL = os.getenv("CHAT_MODEL")
PORTFOLIO_MODEL = os.getenv("PORTFOLIO_MODEL")
KPT_MODEL = os.getenv("KPT_MODEL")
ARCHITECTURE_MODEL = os.getenv("ARCHITECTURE_MODEL")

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


REDIS_HOST = os.getenv("REDIS_HOST", "localhost")
REDIS_PORT = os.getenv("REDIS_PORT", "6379")
REDIS_URL = f"redis://{REDIS_HOST}:{REDIS_PORT}/0"

MYSQL_ROOT_PASSWORD = os.getenv("MYSQL_ROOT_PASSWORD")
MYSQL_DATABASE = os.getenv("MYSQL_DATABASE")
MYSQL_USER = os.getenv("MYSQL_USER")
MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD")
MYSQL_PORT = os.getenv("MYSQL_PORT", "3306")
MYSQL_HOST = os.getenv("MYSQL_HOST")
DATABASE_URL = f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DATABASE}"

AES_PRIVATE_KEY = os.getenv("AES_PRIVATE_KEY")

RABBITMQ_URL = os.getenv("RABBITMQ_URL")
USER_ANALYSIS_QUEUE_NAME = os.getenv("USER_ANALYSIS_QUEUE_NAME")
