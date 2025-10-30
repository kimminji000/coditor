import requests
from app.config.settings import SPRING_BASE_URL

SPRING_PROJECT_API_URL = f"{SPRING_BASE_URL}/projects"


def save_to_spring(project: dict) -> str:
    try:
        response = requests.post(SPRING_PROJECT_API_URL, json=project)
        response.raise_for_status()

        data = response.json()
        project_uuid = data["projectUuid"]

        print(f"Spring 저장 완료: {project.get('title')} → {project_uuid}")
        return project_uuid

    except requests.exceptions.RequestException as e:
        print(f"Spring 통신 오류: {e}")
        raise
    except Exception as e:
        print(f"Spring 저장 실패: {project.get('title')} - {e}")
        raise
