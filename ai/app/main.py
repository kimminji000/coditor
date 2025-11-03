from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.db.qdrant_client import get_qdrant_client
from app.routers import tag_description, similar_projects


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
)


app.include_router(tag_description.router, prefix="/ai")
app.include_router(similar_projects.router, prefix="/ai")


@app.get("/")
def read_root():
    return {"Hello": "World"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
