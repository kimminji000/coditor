from fastapi import APIRouter, HTTPException, Request
from ..services.user_analysis_service import start_user_analysis_job

router = APIRouter(
    prefix="/user-analyze",
    tags=["Analysis"]
)

@router.post("/{user_uuid}")
async def analyze_github_profile(user_uuid: str, request: Request):
    """
    사용자 UUID를 받아 GitHub 프로필을 분석하여 리포트를 생성합니다.
    DB에서 UUID로 사용자를 찾아 GitHub username을 가져와 분석합니다.
    """
    client = request.app.state.http_client
    mq_channel = request.app.state.rabbitmq_channel

    if not mq_channel:
        raise HTTPException(status_code=500, detail="RabbitMQ is not connected.")

    try:
        # UUID를 service에 전달
        job_id = await start_user_analysis_job(client, mq_channel, user_uuid)

        return {
            "message": "GitHub profile analysis started.",
            "user_uuid": user_uuid,
            "job_id": job_id
        }

    except Exception as e:
        print(f"--- ⚠️ /user-analyze 에러 ---: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))