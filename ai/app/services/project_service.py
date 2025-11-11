import requests
from app.config.settings import SPRING_BASE_URL

SPRING_PROJECT_API_URL = f"{SPRING_BASE_URL}/projects"


def save_to_spring(project: dict) -> str:
    """
    Spring 서버에 프로젝트 데이터를 넘기고 projectId를 반환
    """

    try:
        response = requests.post(SPRING_PROJECT_API_URL, json=project)

        print("[Spring 디버그]")
        print(f"- status_code: {response.status_code}")
        print(f"- raw body   : {response.text}")

        response.raise_for_status()

        data = response.json()
        project_uuid = data["projectId"]

        print(f"Spring 저장 완료: {project.get('title')} → {project_uuid}")
        return project_uuid

    except requests.exceptions.RequestException as e:
        print(f"Spring 통신 오류: {e}")
        raise
    except Exception as e:
        print(f"Spring 저장 실패: {project.get('title')} - {e}")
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
