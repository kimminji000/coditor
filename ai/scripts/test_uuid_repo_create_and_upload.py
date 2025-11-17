import os
import sys
import base64
import requests

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.services.github_auth_service import get_decrypted_github_token


def ensure_repo_exists(token: str, repo: str) -> str | None:
    headers = {"Authorization": f"token {token}"}

    # Token owner 조회
    user_info = requests.get("https://api.github.com/user", headers=headers)
    if user_info.status_code != 200:
        print("[Error] 토큰으로 사용자 조회 실패:", user_info.text)
        return None

    owner = user_info.json()["login"]
    print(f"[Test] Token owner = {owner}")

    # repo 존재 확인
    check_url = f"https://api.github.com/repos/{owner}/{repo}"
    res = requests.get(check_url, headers=headers)

    if res.status_code == 200:
        print(f"[GitHub] Repo already exists: {owner}/{repo}")
        return owner

    # repo 생성
    print(f"[GitHub] Repo not found. Creating: {owner}/{repo}")

    create_res = requests.post(
        "https://api.github.com/user/repos",
        headers=headers,
        json={
            "name": repo,
            "description": "Repo created for UUID test",
            "private": False,
            "auto_init": True,  # 기본 README 생성
        },
    )

    if create_res.status_code in (200, 201):
        print(f"[GitHub] Repo created successfully: {owner}/{repo}")
        return owner

    print("[GitHub] Repo creation failed:", create_res.text)
    return None


def upload_readme(owner: str, repo: str, token: str, content: str):
    headers = {
        "Authorization": f"token {token}",
        "Accept": "application/vnd.github+json",
    }

    url = f"https://api.github.com/repos/{owner}/{repo}/contents/README.md"
    print(f"[Test] Upload URL = {url}")

    # 기존 파일 sha 조회
    res = requests.get(url, headers=headers)
    sha = res.json().get("sha") if res.status_code == 200 else None

    payload = {
        "message": "Update README via UUID test script",
        "content": base64.b64encode(content.encode("utf-8")).decode("utf-8"),
        "branch": "main",
    }
    if sha:
        payload["sha"] = sha

    # 업로드
    put_res = requests.put(url, headers=headers, json=payload)

    if put_res.status_code not in (200, 201):
        raise Exception(f"Upload Failed: {put_res.status_code} - {put_res.text}")

    html_url = put_res.json()["content"]["html_url"]
    print(f"[GitHub] README 업로드 성공: {html_url}")
    return html_url


def test_repo_creation_and_upload():
    print("=== UUID 기반 Repo 생성 + README 업로드 테스트 ===")

    # UUID 입력
    user_uuid = input("테스트할 userUuid 입력: ").strip()
    repo_name = input("생성/확인할 repo 이름: ").strip()

    # UUID → GitHub Token
    token = get_decrypted_github_token(user_uuid)
    if not token:
        print("[Error] 해당 UUID로 GitHub 토큰을 찾을 수 없음")
        return

    print(f"[Test] Token 조회 성공: {token[:6]}********")

    # Repo 생성
    owner = ensure_repo_exists(token, repo_name)
    if not owner:
        print("[Error] Repo 생성 실패 — 토큰 권한 부족 가능성 높음")
        return

    # README 업로드 테스트
    readme_content = f"""
# UUID Test Repo
Repo created and updated using UUID test script.

- Owner: {owner}
- Repo: {repo_name}
- UUID: {user_uuid}

테스트 성공 여부를 확인하기 위한 README 파일입니다.
"""

    upload_readme(owner, repo_name, token, readme_content)

    print("\n=== 전체 테스트 완료 ===")


# 실행
if __name__ == "__main__":
    test_repo_creation_and_upload()
