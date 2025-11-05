from fastapi import APIRouter, HTTPException
from fastapi import Request
from app.config.settings import CLAUDE_URL, GMS_API_KEY, FEEDBACK_MODEL
from app.schemas.idea_feedback_schema import IdeaRequest, IdeaFeedbackResponse
from app.services.embedding_service import create_embedding
from app.services.similar_projects_service import find_similar_projects_by_vector
from app.services.project_service import get_project
from app.services.feedback_service import generate_feedback_with_llm

router = APIRouter(prefix="/ideas", tags=["Idea Feedback"])

# 유사도 임계값 (0.8 이상인 결과만 반환)
SIMILARITY_THRESHOLD = 0.8


@router.post("/feedback", response_model=IdeaFeedbackResponse)
def generate_idea_feedback(request: Request, idea: IdeaRequest):
    """
    아이디어를 입력받아:
    1) 임베딩 생성
    2) Qdrant에서 유사 프로젝트 검색
    3) 결과를 조합하여 반환
    """

    qdrant_client = request.app.state.qdrant_client
    if qdrant_client is None:
        raise HTTPException(status_code=500, detail="Qdrant 연결 실패")

    # 아이디어 텍스트로 변환
    idea_text = f"{idea.title or ''} {idea.description}".strip()

    # 임베딩 생성
    try:
        vector = create_embedding(idea_text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"임베딩 생성 실패: {e}")

    # 유사 프로젝트 검색
    try:
        similar_projects = find_similar_projects_by_vector(
            qdrant_client=qdrant_client,
            query_vector=vector,
            similarity_threshold=SIMILARITY_THRESHOLD,
            limit=5,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"유사 프로젝트 검색 실패: {e}")

    # 프로젝트 정보 조회
    project_uuids = [p.uuid for p in similar_projects]

    project_infos = []
    for uuid in project_uuids:
        try:
            info = get_project(uuid)
            project_infos.append(info)
        except Exception as e:
            print(f"{uuid} 조회 실패: {e}")

    # LLM 피드백 생성
    feedback_json = generate_feedback_with_llm(
        idea={"title": idea.title, "description": idea.description},
        projects=project_infos,
    )

    return IdeaFeedbackResponse(**feedback_json)
