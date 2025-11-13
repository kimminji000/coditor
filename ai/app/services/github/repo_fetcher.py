from app.services.github.github_client import GitHubClient


def fetch_repo_bundle(owner: str, repo: str, username: str, token: str):
    """
    포트폴리오 생성용 GitHub 전체 데이터 번들 수집
    """
    client = GitHubClient(token)

    repo_info = client.get_repo(owner, repo)
    languages = client.get_languages(owner, repo)
    commits = client.get_commits(owner, repo, author=username)
    issues = client.get_issues(owner, repo)
    pulls = client.get_pulls(owner, repo)
    readme = client.get_readme_markdown(owner, repo)

    return {
        "repo": repo_info,
        "languages": languages,
        "commits": commits,
        "issues": issues,
        "pull_requests": pulls,
        "readme": readme,
    }
