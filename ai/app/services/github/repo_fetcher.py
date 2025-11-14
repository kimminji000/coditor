from app.schemas.github_schema import GitHubRepoBundle
from app.services.github.github_client import GitHubClient


def fetch_repo_bundle(
    owner: str, repo: str, username: str, token: str
) -> GitHubRepoBundle:
    """
    포트폴리오 생성용 GitHub 전체 데이터 번들 수집
    """
    client = GitHubClient(token)

    repo_info = client.get_repo(owner, repo)

    commits_raw = client.get_commits(owner, repo, username)
    commits = []
    for c in commits_raw:
        sha = c.get("sha")
        if sha:
            try:
                detail = client.get_commit_detail(owner, repo, sha)
                commits.append(detail)
            except:
                commits.append(c)  # 실패 시 raw라도 넣기

    issues = client.get_issues(owner, repo, username)
    pulls = client.get_pulls(owner, repo, username)
    readme = client.get_readme_markdown(owner, repo)
    contributors = client.get_contributors(owner, repo)

    return GitHubRepoBundle(
        repo=repo_info,
        commits=commits,
        issues=issues,
        pull_requests=pulls,
        readme=readme,
        contributors=contributors,
    )
