import base64
import requests
from datetime import datetime


async def upload_til_to_github(token: str, owner: str, repo: str, content: str):
    date = datetime.now().strftime("%Y-%m-%d")
    filename = f"{date}-KPT.md"

    url = f"https://api.github.com/repos/{owner}/{repo}/contents/TIL/{filename}"
    headers = {"Authorization": f"token {token}"}

    data = {
        "message": f"Auto KPT for {date}",
        "content": base64.b64encode(content.encode()).decode(),
    }

    return requests.put(url, json=data, headers=headers)
