from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.db.vector_client import get_qdrant_client
from app.routers import (
    tag_description_router,
    similar_projects_router,
    idea_feedback_router,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 FastAPI 서버 시작 중...")

    client = get_qdrant_client()
    app.state.qdrant_client = client

    yield

    print("🛑 FastAPI 서버 종료 중...")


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


@app.get("/")
def read_root():
    return {"Hello": "World"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
