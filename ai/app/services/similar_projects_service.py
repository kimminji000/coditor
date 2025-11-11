from fastapi import HTTPException
from app.schemas.similar_project_schema import SimilarItem


def find_similar_projects_by_vector(
    qdrant_client,
    query_vector: list[float],
    base_uuid: str | None = None,
    similarity_threshold: float = 0.8,
    limit: int = 5,
) -> list[SimilarItem]:
    """
    주어진 벡터를 기반으로 유사한 프로젝트 UUID 목록을 반환
    - base_uuid가 있으면: 자기 자신 제외
    - base_uuid가 없으면: 전체 결과 반환
    """

    if not query_vector or not isinstance(query_vector, list):
        raise HTTPException(status_code=400, detail="유효한 벡터가 필요합니다.")

    try:
        # 벡터 기반 유사도 검색 수행
        search_result = qdrant_client.search(
            collection_name="projects",
            query_vector=query_vector,
            score_threshold=similarity_threshold,
            limit=limit + 1,  # 자기 자신 포함될 수 있어서
        )

        # 결과 변환
        similar_projects = [
            SimilarItem(uuid=str(hit.id), similarity=round(hit.score * 100))
            for hit in search_result
            if base_uuid is None or str(hit.id) != base_uuid
        ]

        # limit 개수만 반환
        return similar_projects[:limit]

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Qdrant 검색 중 오류 발생: {e}")
