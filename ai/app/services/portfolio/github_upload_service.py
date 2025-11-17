import base64
import requests

from app.services.github.github_repo_service import ensure_repo_exists


def upload_portfolio_to_github(
    owner: str,
    repo: str,
    token: str,
    path: str,
    markdown_text: str,
    commit_message: str = "Add auto-generated portfolio",
    branch: str = "main",
):
    """
    Markdown 파일을 GitHub Repo에 업로드 (기존 파일 있으면 업데이트)
    - owner: 깃허브 사용자명
    - repo: 업로드할 리포지토리 이름
    - token: Personal Access Token (repo 권한 필요)
    - path: 저장할 경로 (예: 'portfolios/kimminji_portfolio.md')
    - markdown_text: 업로드할 Markdown 내용
    """

    ensure_repo_exists(token, owner, repo)

    # API URL 구성
    url = f"https://api.github.com/repos/{owner}/{repo}/contents/{path}"
    headers = {
        "Authorization": f"token {token}",
        "Accept": "application/vnd.github+json",
    }

    # 기존 파일 존재 여부 확인 (수정 커밋 위해 sha 필요)
    response = requests.get(url, headers=headers)
    sha = response.json().get("sha") if response.status_code == 200 else None

    # 업로드 payload
    data = {
        "message": commit_message,
        "content": base64.b64encode(markdown_text.encode("utf-8")).decode("utf-8"),
        "branch": branch,
    }
    if sha:
        data["sha"] = sha

    # 업로드 요청
    upload_response = requests.put(url, headers=headers, json=data)

    if upload_response.status_code not in (200, 201):
        raise Exception(
            f"GitHub 업로드 실패: {upload_response.status_code} - {upload_response.text}"
        )

    result = upload_response.json()
    html_url = result.get("content", {}).get("html_url", "")
    print(f"[GitHub] ✅ Markdown 업로드 완료: {html_url}")
    return html_url
