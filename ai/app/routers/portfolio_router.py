from fastapi import APIRouter, BackgroundTasks
from app.services.portfolio.portfolio_background import generate_portfolio_background
from datetime import datetime


def dt(s):
    try:
        return datetime.fromisoformat(s.replace("Z", "+00:00"))
    except:
        return None


router = APIRouter(prefix="/artifacts", tags=["Artifacts"])


@router.post("/portfolio/{userUuid}")
def build_user_portfolios(userUuid: str, background_tasks: BackgroundTasks):
    """
    포트폴리오 생성 비동기 실행 시작
    """
    background_tasks.add_task(generate_portfolio_background, userUuid)

    return {
        "status": "processing",
        "message": "포트폴리오 생성 작업이 백그라운드에서 시작되었습니다.",
        "userUuid": userUuid,
    }
