from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.db.vector_client import get_qdrant_client
from app.routers import (
    tag_description_router,
    similar_projects_router,
    idea_feedback_router,
    chat_router,
)
from app.batch.scheduler import start_scheduler


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 FastAPI 서버 시작 중...")

    # Qdrant 클라이언트 설정
    client = get_qdrant_client()
    app.state.qdrant_client = client

    # APScheduler 실행
    scheduler = start_scheduler()
    app.state.scheduler = scheduler
    yield

    # 서버 종료 시 스케줄러 중지
    scheduler.shutdown()
    print("APScheduler 중지")
    print("FastAPI 서버 종료 중...")


app = FastAPI(
    title="SSArchive API",
    description="싸카이브 AI API 서버",
    version="1.0.0",
    lifespan=lifespan,
    root_path="/api/ai",
)


app.include_router(tag_description_router.router)
app.include_router(similar_projects_router.router)
app.include_router(idea_feedback_router.router)
app.include_router(chat_router.router)


@app.get("/")
def read_root():
    return {"Hello": "World"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
