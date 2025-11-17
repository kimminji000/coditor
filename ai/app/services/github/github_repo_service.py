import requests


def ensure_repo_exists(token: str, owner: str, repo: str):
    """
    해당 owner/repo가 존재하는지 확인하고,
    없으면 자동 생성한다.
    """
    headers = {"Authorization": f"token {token}"}

    # 존재 여부 확인
    check_url = f"https://api.github.com/repos/{owner}/{repo}"
    check_res = requests.get(check_url, headers=headers)

    if check_res.status_code == 200:
        # 이미 존재 → OK
        print(f"[GitHub] Repo exists: {owner}/{repo}")
        return True

    # 존재하지 않는 경우(404)
    if check_res.status_code == 404:
        print(f"[GitHub] Repo not found. Creating: {owner}/{repo}")

        create_url = "https://api.github.com/user/repos"

        payload = {
            "name": repo,
            "description": "Auto-generated TIL/KPT archive",
            "private": False,
            "auto_init": True,  # 기본 README 생성
        }

        create_res = requests.post(create_url, json=payload, headers=headers)

        if create_res.status_code in (200, 201):
            print(f"[GitHub] Repo created: {owner}/{repo}")
            return True

        print("[GitHub] Repo creation failed:", create_res.text)
        return False

    # 권한 문제 등
    print("[GitHub] Repo check failed:", check_res.text)
    return False
