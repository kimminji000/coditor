import requests
from app.schemas.project_analysis_schema import ProjectAnalysisResult
from app.config.settings import SPRING_BASE_URL

SPRING_PROJECT_API_URL = f"{SPRING_BASE_URL}/projects"


def save_to_spring(project: ProjectAnalysisResult) -> str:
    """
    Spring 서버에 프로젝트 데이터를 넘기고 projectId를 반환
    """

    try:
        project_data = project.model_dump()

        response = requests.post(SPRING_PROJECT_API_URL, json=project_data)

        response.raise_for_status()

        data = response.json()
        project_uuid = data.get("projectId")

        print(f"Spring 저장 완료: {project_data.get('title')} → {project_uuid}")
        return project_uuid

    except requests.exceptions.RequestException as e:
        print(f"Spring 통신 오류: {e}")
        raise
    except Exception as e:
        title = getattr(project, "title", "(제목 없음)")
        print(f"Spring 저장 실패: {title} - {e}")
        raise


def get_project(project_uuid: str) -> dict:
    """
    특정 UUID의 프로젝트 상세 정보를 조회
    """

    try:
        response = requests.get(f"{SPRING_PROJECT_API_URL}/{project_uuid}")
        response.raise_for_status()
        return response.json()

    except requests.exceptions.RequestException as e:
        print(f"Spring 통신 오류: {e}")
        raise
