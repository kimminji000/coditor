import os
import json
from app.services.project_service import save_to_spring
from app.services.embedding_service import create_embedding
from app.services.vector_service import ensure_collection_exists, save_to_qdrant
from app.utils.text_converter import project_to_text


def ingest_projects_from_folder(projects_dir: str = "projects"):
    ensure_collection_exists()

    files = [f for f in os.listdir(projects_dir) if f.endswith(".json")]
    print(f"총 {len(files)}개의 프로젝트 파일 적재 시작\n")

    for idx, filename in enumerate(files, start=1):
        path = os.path.join(projects_dir, filename)

        try:
            with open(path, "r", encoding="utf-8") as f:
                project = json.load(f)

            print(f"[{idx}/{len(files)}] {filename} 처리 중...")

            project_uuid = save_to_spring(project)

            text = project_to_text(project)

            vector = create_embedding(text)

            save_to_qdrant(project_uuid, vector)

        except Exception as e:
            print(f"{filename} 처리 실패: {e}\n")
            continue

    print("\n모든 프로젝트 인제스트 완료")
