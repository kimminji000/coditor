from fastapi import APIRouter, HTTPException, Request
from ..services.user_analysis_service import generate_user_analysis 

router = APIRouter(
    prefix="/user-analyze",
    tags=["Analysis"]
)

@router.get("/{username}")
async def analyze_github_profile(username: str, request: Request):
    """
    GitHub 사용자 프로필을 분석하여 MVP v1.5 리포트를 생성합니다.
    """
    client = request.app.state.http_client 
    
    try:
        # 2. 함수명 변경
        report = await generate_user_analysis(client, username)
        return report
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))