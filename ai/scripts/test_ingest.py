import sys, os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.services.github_service import search_repositories
from app.services.extract_service import extract_metadata, extract_key_files
from app.services.analysis_service import analyze
from app.services.project_service import save_to_spring
from app.services.embedding_service import create_embedding
from app.services.vector_service import save_to_qdrant
from app.utils.text_converter import project_to_text


def test_single_repo():
    """
    GitHub → 분석 → Spring → Qdrant 전체 파이프라인 테스트 (단일 프로젝트)
    """
    repos = search_repositories("프로젝트", page=1)
    if not repos:
        print("검색 결과 없음")
        return

    repo = repos[0] 
    print(f"테스트 대상: {repo['html_url']}")

    # 메타데이터 추출
    project_meta = extract_metadata(repo)
    if not project_meta:
        print("README 없음 → 스킵")
        return

    # 주요 파일 추출
    owner, repo_name = project_meta["full_name"].split("/")
    key_files = extract_key_files(owner, repo_name)

    # 분석
    analyzed = analyze(project_meta, key_files)
    if not analyzed:
        print("분석 실패")
        return

    # Spring에 저장 → project_id 획득
    project_id = save_to_spring(analyzed)

    # 텍스트 변환 → 임베딩 생성
    text = project_to_text(analyzed)
    vector = create_embedding(text)

    # Qdrant에 저장
    save_to_qdrant(project_id, vector, repo["html_url"])

    print("\n단일 프로젝트 인제스트 완료")


if __name__ == "__main__":
    test_single_repo()
