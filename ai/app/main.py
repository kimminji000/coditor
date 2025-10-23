from fastapi import FastAPI
from contextlib import asynccontextmanager
import asyncio
from app.db.qdrant_client import get_qdrant_client
from app.kafka.kafka_consumer import consume 


@asynccontextmanager
async def lifespan(app: FastAPI):
    # 앱 시작 시
    print("🚀 FastAPI 서버 시작 중...")

    # Qdrant 연결
    client = get_qdrant_client()
    app.state.qdrant_client = client

    # Kafka Consumer 비동기 실행
    print("🔄 Kafka Consumer 시작 중...")
    asyncio.create_task(consume())

    yield

    # 앱 종료 시
    print("🛑 FastAPI 서버 종료 중...")


app = FastAPI(lifespan=lifespan)


@app.get("/")
def read_root():
    return {"Hello": "World"}
