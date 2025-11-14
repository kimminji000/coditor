from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.db.vector_client import get_qdrant_client
from app.routers import (
    tag_description_router,
    similar_projects_router,
    chat_router,
    mcp_test_router,
    portfolio_router,
    user_analysis_router,
    github_search_router,
)
from app.batch.scheduler import start_scheduler
from app.services.mcp_client import init_mcp_client, shutdown_mcp_client
from app.config.settings import GITHUB_TOKEN
from app.services import mq_service

import logging
import httpx

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 FastAPI 서버 시작 중...")

    # Qdrant 클라이언트 설정
    client = get_qdrant_client()
    app.state.qdrant_client = client
    # 앱 시작 시: AsyncClient 생성
    app.state.http_client = httpx.AsyncClient()

    # MCP 클라이언트 초기화
    # if GITHUB_TOKEN:
    #     try:
    #         mcp_client = init_mcp_client(GITHUB_TOKEN)
    #         app.state.mcp_client = mcp_client
    #         print("✅ GitHub MCP 클라이언트 초기화 완료")
    #     except Exception as e:
    #         logger.error(f"❌ MCP 클라이언트 초기화 실패: {e}")
    #         logger.warning("⚠️ MCP 없이 서버를 시작합니다")
    # else:
    #     logger.warning(
    #         "⚠️ GITHUB_TOKEN이 설정되지 않아 MCP 클라이언트를 초기화하지 않습니다"
    #     )

    # APScheduler 실행
    # scheduler = start_scheduler()
    # app.state.scheduler = scheduler
    try:
        await mq_service.connect_to_rabbitmq(app)
        print("--- RabbitMQ 연결 성공 ---")
    except Exception as e:
        print(f"--- ⚠️ RabbitMQ 연결 실패 ---: {e}")

    yield

    # 서버 종료 시 스케줄러 중지
    # scheduler.shutdown()
    # print("APScheduler 중지")

    # shutdown_mcp_client()
    # print("MCP 클라이언트 종료")

    # 앱 종료 시: AsyncClient 닫기
    await app.state.http_client.close()

    # RabbitMQ 연결 닫기
    await mq_service.close_rabbitmq_connection(app)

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
app.include_router(chat_router.router)
app.include_router(mcp_test_router.router)
app.include_router(portfolio_router.router)
app.include_router(user_analysis_router.router)
app.include_router(github_search_router.router)


@app.get("/")
def read_root():
    return {"Hello": "World"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
