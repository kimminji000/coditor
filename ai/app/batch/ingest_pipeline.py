import time
from app.services.github_service import search_repositories
from app.services.extract_service import extract_metadata, extract_key_files
from app.services.analysis_service import analyze
from app.services.project_service import save_to_spring
from app.services.embedding_service import create_embedding
from app.services.vector_service import already_exists, save_to_qdrant
from app.utils.text_converter import project_to_text


def run_daily_ingest(query="project", start_page=1, pages_per_day=1):
    """
    GitHub → LLM → Spring → Qdrant 자동화 파이프라인
    """
    for page in range(start_page, start_page + pages_per_day):
        repos = search_repositories(query, page=page)
        print(f"\n{page}페이지 ({len(repos)}개) 처리 중...")

        for repo in repos:
            repo_url = repo["html_url"]

            # 중복 검사 (Qdrant payload 기반)
            if already_exists(repo_url):
                print(f"중복 건너뜀: {repo_url}")
                continue

            # 메타데이터 추출
            project_meta = extract_metadata(repo)
            if not project_meta:  # README 없는 경우 스킵
                print(f"README 없음 → {repo['html_url']} 스킵")
                continue

            # 주요 파일 추출
            full_name = project_meta.get("full_name", "")
            if "/" not in full_name:
                print(f"저장소 이름 형식 오류: {full_name}")
                continue
            owner, repo_name = full_name.split("/", 1)
            key_files = extract_key_files(owner, repo_name)

            # 분석 (README + 코드 구조 기반)
            analyzed_project = analyze(project_meta, key_files)
            if not analyzed_project:
                print(f"분석 실패: {repo_url}")
                continue

            # log
            # os.makedirs("logs", exist_ok=True)
            # filename = f"logs/project_data_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
            # with open(filename, "w", encoding="utf-8") as f:
            #     json.dump(analyzed.model_dump(), f, ensure_ascii=False, indent=2)

            # Spring에 저장 → project_id 획득
            project_id = save_to_spring(analyzed_project)

            # 텍스트 변환 → 임베딩 생성
            text = project_to_text(analyzed_project)
            vector = create_embedding(text)

            # Qdrant 벡터 및 URL 저장
            save_to_qdrant(project_id, vector, repo_url)

            time.sleep(2)
        print(f"{page}페이지 처리 완료\n")
