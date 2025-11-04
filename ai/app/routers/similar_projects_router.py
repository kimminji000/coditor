from fastapi import APIRouter, HTTPException, Request
from qdrant_client.models import Filter, FieldCondition, MatchValue
from app.schemas.similar_project_schema import SimilarItem, SimilarProjectsResponse

router = APIRouter(prefix="/projects", tags=["Project Similarity"])

SIMILARITY_THRESHOLD = 0.8


@router.get("/{project_uuid}/similar", response_model=SimilarProjectsResponse)
def get_similar_projects(request: Request, project_uuid: str):

    qdrant_client = request.app.state.qdrant_client

    if qdrant_client is None:
        raise HTTPException(status_code=500, detail="Qdrant 연결 실패")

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

    target_vector = hits[0].vector

    similarity_threshold = SIMILARITY_THRESHOLD

    search_result = qdrant_client.search(
        collection_name="projects",
        query_vector=target_vector,
        score_threshold=similarity_threshold,
        limit=6,
    )

    similar_projects = []
    for hit in search_result:
        if str(hit.id) == project_uuid:
            continue

        similar_projects.append(
            SimilarItem(uuid=str(hit.id), similarity=round(hit.score, 4))  # 점수(0~1)
        )

    return SimilarProjectsResponse(
        base_project=project_uuid, similar_projects=similar_projects
    )
