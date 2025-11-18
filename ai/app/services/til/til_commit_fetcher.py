import requests
from datetime import datetime, timedelta
from typing import List, Dict


async def fetch_today_commits(token: str, owner: str, repo: str) -> List[Dict]:
    """
    GitHub API를 사용해 '오늘 커밋한 기록'만 가져온다.
    포함 정보:
    - 커밋 메시지
    - 커밋 시간
    - 변경된 파일 목록
    - diff(patch)
    """
    # 오늘 00시 기준 ISO 시간
    today_start = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0)
    iso_time = today_start.isoformat() + "Z"

    url = f"https://api.github.com/repos/{owner}/{repo}/commits"
    headers = {"Authorization": f"token {token}"}
    params = {"since": iso_time}

    resp = requests.get(url, headers=headers, params=params)
    resp.raise_for_status()

    commits = resp.json()

    detailed_commits = []

    for c in commits:
        sha = c["sha"]
        commit_detail_url = f"https://api.github.com/repos/{owner}/{repo}/commits/{sha}"
        detail_resp = requests.get(commit_detail_url, headers=headers)
        detail_resp.raise_for_status()

        data = detail_resp.json()

        detailed_commits.append(
            {
                "sha": sha,
                "message": data["commit"]["message"],
                "date": data["commit"]["author"].get("date"),
                "files": [
                    {
                        "filename": f["filename"],
                        "status": f.get("status"),
                        "changes": f.get("changes"),
                        "patch": f.get("patch"),
                    }
                    for f in data.get("files", [])
                ],
            }
        )

    return detailed_commits
