import requests, base64
from app.config.settings import GITHUB_API, GITHUB_TOKEN

def _get_auth_header(token: str = None) -> dict:
    """
    사용자 토큰이 있으면 사용자 토큰을, 없으면 서버의 GITHUB_TOKEN을 사용
    """
    auth_token = token if token else GITHUB_TOKEN
    if not auth_token:
        # 토큰이 아예 없으면 401 에러 유발 (권한 없음)
        return {}
    return {"Authorization": f"Bearer {auth_token}"}


def search_repositories(query: str, page: int = 1, per_page: int = 30, token: str = None):
    """
    검색어(query)로 GitHub 저장소 검색 (사용자 토큰 지원)
    """
    url = f"{GITHUB_API}/search/repositories"
    params = {
        "q": query,
        "sort": "best match",
        "order": "desc",
        "page": page,
        "per_page": per_page,
    }

    res = requests.get(url, headers=_get_auth_header(token), params=params)

    if res.status_code == 403:
        print("GitHub API rate limit 초과.")
        return []

    res.raise_for_status() # 401 (토큰 없음) 등 에러 발생
    return res.json().get("items", [])


def get_repo_topics(owner: str, repo: str, token: str = None):
    """
    GitHub 저장소의 topics 조회 (사용자 토큰 지원)
    """
    url = f"{GITHUB_API}/repos/{owner}/{repo}/topics"
    headers = {
        **_get_auth_header(token), # 토큰 헤더 병합
        "Accept": "application/vnd.github.mercy-preview+json",
    }

    res = requests.get(url, headers=headers)
    if res.status_code == 200:
        return res.json().get("names", [])

    print(f"Topics 조회 실패: {owner}/{repo}")
    return []


def get_readme(owner: str, repo: str, token: str = None):
    """
    GitHub 저장소의 README.md 추출 (사용자 토큰 지원)
    """
    url = f"{GITHUB_API}/repos/{owner}/{repo}/readme"
    res = requests.get(url, headers=_get_auth_header(token))

    if res.status_code == 200:
        return base64.b64decode(res.json()["content"]).decode("utf-8", errors="ignore")

    print(f"README 없음: {owner}/{repo}")
    return None


def get_repo_tree(owner: str, repo: str, token: str = None):
    """
    GitHub 전체 파일 트리 구조 조회 (사용자 토큰 지원)
    """
    for branch in ["main", "master"]:
        url = f"{GITHUB_API}/repos/{owner}/{repo}/git/trees/{branch}?recursive=1"
        res = requests.get(url, headers=_get_auth_header(token))

        if res.status_code == 200:
            data = res.json()
            return [
                item["path"] for item in data.get("tree", []) if item["type"] == "blob"
            ]

    print(f"트리 조회 실패: {owner}/{repo}")
    return []


def get_file_content(owner: str, repo: str, path: str, token: str = None):
    """
    GitHub 특정 파일의 내용(Base64 디코딩) (사용자 토큰 지원)
    """
    url = f"{GITHUB_API}/repos/{owner}/{repo}/contents/{path}"
    res = requests.get(url, headers=_get_auth_header(token))

    if res.status_code != 200:
        return None

    data = res.json()
    return base64.b64decode(data["content"]).decode("utf-8", errors="ignore")
