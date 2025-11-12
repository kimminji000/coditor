from fastapi import APIRouter, HTTPException
from app.schemas.tag_description_schema import TagRequest, TagResponse
from app.services.tag_description_service import generate_tag_description


router = APIRouter(prefix="/tags", tags=["Tag Description"])


@router.post("", response_model=TagResponse)
def create_tag_description(request: TagRequest):
    """
    태그 설명 생성 API
    """
    tag = request.tag

    try:
        description = generate_tag_description(tag)
        return {"tag": tag, "description": description}

    except Exception as e:
        print(f"[Tag 설명 생성 오류] {e}")
        raise HTTPException(
            status_code=500, detail="태그 설명 생성 중 오류가 발생했습니다."
        )
