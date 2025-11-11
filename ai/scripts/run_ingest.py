import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.services.ingest_service import ingest_projects_from_folder

if __name__ == "__main__":
    print("🚀 프로젝트 인제스트 시작\n")

    projects_dir = "projects_data"

    if not os.path.exists(projects_dir):
        print(f"'{projects_dir}' 폴더를 찾을 수 없습니다. 경로를 확인하세요.")
        sys.exit(1)

    try:
        ingest_projects_from_folder(projects_dir)
        print("\n모든 프로젝트 인제스트 완료")

    except Exception as e:
        print(f"\n인제스트 중 오류 발생: {e}")
        sys.exit(1)
