from langchain_core.tools import tool

# --- 도구(Tool) 정의 ---

@tool
def generate_architecture_tool(owner: str, repo: str) -> str:
    """
    사용자가 특정 GitHub 레포지토리(owner, repo)의 시스템 아키텍처,
    다이어그램, 또는 인프라 구조를 그려달라고 명시적으로 요청할 때만 사용합니다.

    [중요 지침]
    1. 반드시 'architecture-beta' 문법을 사용하세요.
    2. ID(식별자)에는 절대로 하이픈(-)을 쓰지 마세요. (예: 'react-dom' -> 'reactdom')
    3. 라벨([]) 안에는 특수 문자를 절대 포함하지 마세요. (예: 'package.json' -> 'package json')

    Args:
        owner: GitHub 레포지토리 소유자
        repo: 레포지토리 이름
    """
    # 이 도구는 시그니처(함수명, 설명, 인자)만 제공합니다.
    # 실제 실행 로직은 tool_node에 있습니다.
    pass

@tool
def search_github_repositories(user_query: str, page: int = 1, per_page: int = 5) -> str:
    """
    사용자가 자연어(한글 등)로 GitHub 저장소를 검색하고 싶을 때 사용합니다.
    (예: "React와 Spring Boot 쓴 프로젝트 찾아줘", "파이썬 머신러닝 프로젝트 추천해줘")

    Args:
        user_query: 사용자의 원본 자연어 검색어. (LLM이 번역하거나 수정하지 않은 원본)
        page: 페이지 번호 (기본값 1)
        per_page: 반환할 결과 수 (기본값 5)
    """
    # 실제 로직은 tool_node에 있습니다.
    pass

@tool
def find_similar_projects(project_uuid: str, limit: int = 3) -> str:
    """
    현재 DB에 저장된 프로젝트 중, 주어진 project_uuid와 가장 유사한 프로젝트를
    최대 3개(limit)까지 찾아줍니다. 사용자가 "이 프로젝트랑 비슷한 거 찾아줘"라고
    특정 프로젝트를 지칭할 때 사용합니다.

    Args:
        project_uuid: 유사도 비교의 기준이 될 프로젝트의 UUID
        limit: 반환할 최대 프로젝트 개수 (기본값 3)
    """
    # 실제 로직은 tool_node에 있습니다.
    pass

# --- 도구 리스트 및 맵 ---
tools = [generate_architecture_tool, search_github_repositories, find_similar_projects]
tools_by_name = {t.name: t for t in tools}
