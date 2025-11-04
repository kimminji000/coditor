from fastapi import APIRouter, HTTPException, Request
from qdrant_client.models import Filter, FieldCondition, MatchValue
from app.schemas.similar_project_schema import SimilarProjectsResponse
from app.services.similar_projects_service import find_similar_projects_by_vector

router = APIRouter(prefix="/projects", tags=["Project Similarity"])

# 유사도 임계값 (0.8 이상인 결과만 반환)
SIMILARITY_THRESHOLD = 0.8


@router.get("/{project_uuid}/similar", response_model=SimilarProjectsResponse)
def get_similar_projects(request: Request, project_uuid: str):
    """
    주어진 프로젝트 UUID를 기준으로 유사한 프로젝트를 조회
    """
    
    qdrant_client = request.app.state.qdrant_client
    if qdrant_client is None:
        raise HTTPException(status_code=500, detail="Qdrant 연결 실패")

    # 해당 프로젝트의 벡터 데이터 조회
    hits, _ = qdrant_client.scroll(
        collection_name="projects",
        scroll_filter=Filter(
            must=[FieldCondition(key="id", match=MatchValue(value=project_uuid))]
        ),
        limit=1,
        with_vectors=True,
    )

    if not hits:
        raise HTTPException(
            status_code=404, detail="해당 UUID의 프로젝트 벡터를 찾을 수 없습니다."
        )

    # 검색 대상 프로젝트 벡터 추출
    target_vector = hits[0].vector

    # 유사 프로젝트 검색
    similar_projects = find_similar_projects_by_vector(
        qdrant_client=qdrant_client,
        query_vector=target_vector,
        base_uuid=project_uuid,
        similarity_threshold=SIMILARITY_THRESHOLD,
        limit=5,
    )

    return SimilarProjectsResponse(
        base_project=project_uuid, similar_projects=similar_projects
    )
