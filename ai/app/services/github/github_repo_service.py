import requests


def ensure_repo_exists(token: str, repo: str) -> str | None:
    """
    token 소유자 계정(owner) 아래 repo가 존재하는지 확인하고,
    없으면 생성한 뒤 owner를 반환한다.
    """
    headers = {"Authorization": f"token {token}"}

    # Token owner 조회
    user_info = requests.get("https://api.github.com/user", headers=headers)
    if user_info.status_code != 200:
        print("[GitHub] Token owner 조회 실패:", user_info.text)
        return None

    owner = user_info.json()["login"]

    # repo 존재 여부 확인
    check_url = f"https://api.github.com/repos/{owner}/{repo}"
    check_res = requests.get(check_url, headers=headers)

    # 이미 존재 → OK
    if check_res.status_code == 200:
        print(f"[GitHub] Repo exists: {owner}/{repo}")
        return owner

    # 존재하지 않는 경우(404)
    if check_res.status_code == 404:
        print(f"[GitHub] Repo not found. Creating: {owner}/{repo}")

        create_res = requests.post(
            "https://api.github.com/user/repos",
            headers=headers,
            json={
                "name": repo,
                "description": "Auto-generated artifacts archive",
                "private": False,
                "auto_init": False,
            },
        )

        if create_res.status_code in (200, 201):
            print(f"[GitHub] Repo created: {owner}/{repo}")
            return owner

        print("[GitHub] Repo creation failed:", create_res.text)
        return None

    # 권한 문제 등
    print("[GitHub] Repo check failed:", check_res.text)
    return None
