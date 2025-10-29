from fastapi import FastAPI
from contextlib import asynccontextmanager
import asyncio
from app.db.qdrant_client import get_qdrant_client
from app.kafka.kafka_consumer import consume


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 FastAPI 서버 시작 중...")

    client = get_qdrant_client()
    app.state.qdrant_client = client

    print("🔄 Kafka Consumer 시작 중...")
    consumer_task = asyncio.create_task(consume())

    yield
    consumer_task.cancel()

    print("🛑 FastAPI 서버 종료 중...")


app = FastAPI(lifespan=lifespan)


@app.get("/")
def read_root():
    return {"Hello": "World"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
