from fastapi import APIRouter, HTTPException
import requests
from pydantic import BaseModel
from app.config.settings import CLAUDE_URL, GMS_API_KEY, TAG_MODEL
from app.schemas.tag_description import TagRequest


router = APIRouter(prefix="/tags", tags=["Tag Description"])

DESCRIPTION_URL = f"{CLAUDE_URL}/messages"


@router.post("")
def generate_tag_description(request: TagRequest):
    tag = request.tag

    prompt = f"""
    태스크: '{tag}'에 대한 간결한 설명 생성

    요구사항:
    1. 길이 제한: 띄어쓰기 포함하여 정확히 15자 이하
    2. 형식: 명사 또는 명사구로 종결
    3. 제약: '{tag}'라는 단어 자체는 사용 금지
    4. 개발 기술, IT 관련 용어 및 도구 내에서 가장 적절한 의미로 해석

    검증 프로세스:
    - 작성한 설명의 모든 글자를 세어 확인
    - 띄어쓰기는 1자로 계산
    - 15자를 초과하는 경우 재작성

    출력 형식:
    오직 설명만 출력 (글자 수 계산, 확인 메시지 등 부가 정보 출력 금지)
    """

    headers = {
        "Content-Type": "application/json",
        "x-api-key": GMS_API_KEY,
        "anthropic-version": "2023-06-01",
    }

    data = {
        "model": TAG_MODEL,
        "max_tokens": 150,
        "messages": [{"role": "user", "content": prompt}],
    }

    try:
        # GMS 호출
        response = requests.post(DESCRIPTION_URL, headers=headers, json=data)
        response.raise_for_status()
        result = response.json()

        # Claude 응답 추출
        content = result.get("content", [])
        description = (
            content[0].get("text") if content else "설명을 생성하지 못했습니다."
        )

        return {"tag": tag, "description": description}
    except Exception as e:
        print(f"tag 설명 생성 실패: {e}")
        raise HTTPException(status_code=500, detail=f"설명 생성 실패: {e}")
