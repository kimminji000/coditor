import requests
from typing import Any, Dict, Optional


class GitHubClient:
    BASE_URL = "https://api.github.com"

    def __init__(self, token: str):
        self.token = token
        if not self.token:
            raise ValueError("GITHUB_TOKEN이 설정되어 있지 않습니다.")

        self.session = requests.Session()
        self.session.headers.update(
            {
                "Authorization": f"Bearer {self.token}",
                "Accept": "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
            }
        )

    def _get(self, path: str, params: Optional[Dict[str, Any]] = None) -> Any:
        url = f"{self.BASE_URL}{path}"
        res = self.session.get(url, params=params, timeout=10)
        res.raise_for_status()
        return res.json()

    def get_authenticated_user(self):
        return self._get("/user")

    def get_my_repos(self, per_page: int = 100):
        return self._get("/user/repos", params={"per_page": per_page})

    def get_my_orgs(self):
        return self._get("/user/orgs")

    def get_org_repos(self, org: str, per_page: int = 100):
        return self._get(f"/orgs/{org}/repos", params={"per_page": per_page})

    def get_all_repos(self, per_page: int = 100):
        """
        개인 + 조직 저장소 전체 가져오기
        """
        all_repos = []

        # 1) 개인 저장소
        try:
            my_repos = self.get_my_repos(per_page=per_page)
            all_repos.extend(my_repos)
        except Exception as e:
            print(f"[GitHubClient] 개인 저장소 조회 실패: {e}")

        # 2) 내가 속한 조직 목록
        try:
            orgs = self.get_my_orgs()
        except Exception as e:
            print(f"[GitHubClient] 조직 목록 조회 실패: {e}")
            orgs = []

        # 3) 각 조직 저장소 조회
        for org in orgs:
            org_login = org.get("login")
            if not org_login:
                continue

            try:
                org_repos = self.get_org_repos(org_login, per_page=per_page)
                all_repos.extend(org_repos)
            except Exception as e:
                print(f"[GitHubClient] 조직 '{org_login}' 저장소 조회 실패: {e}")

        return all_repos

    def get_repo(self, owner: str, repo: str):
        return self._get(f"/repos/{owner}/{repo}")

    def get_languages(self, owner: str, repo: str):
        return self._get(f"/repos/{owner}/{repo}/languages")

    def get_commits(self, owner: str, repo: str, author: Optional[str] = None):
        params = {"per_page": 100}
        if author:
            params["author"] = author
        return self._get(f"/repos/{owner}/{repo}/commits", params=params)

    def get_commit_detail(self, owner: str, repo: str, sha: str):
        return self._get(f"/repos/{owner}/{repo}/commits/{sha}")

    def get_issues(self, owner: str, repo: str, creator: Optional[str] = None):
        params = {"state": "all"}
        if creator:
            params["creator"] = creator
        return self._get(f"/repos/{owner}/{repo}/issues", params=params)

    def get_pulls(self, owner: str, repo: str, creator: Optional[str] = None):
        params = {"state": "all"}
        if creator:
            params["creator"] = creator
        return self._get(f"/repos/{owner}/{repo}/pulls", params=params)

    def get_readme_markdown(self, owner: str, repo: str):
        res = self.session.get(
            f"{self.BASE_URL}/repos/{owner}/{repo}/readme",
            headers={"Accept": "application/vnd.github.raw"},
            timeout=10,
        )

        if res.status_code == 200:
            return res.text

        return None

    def get_contributors(self, owner: str, repo: str):
        return self._get(f"/repos/{owner}/{repo}/contributors")
