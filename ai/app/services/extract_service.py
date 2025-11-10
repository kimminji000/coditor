from app.services.github_service import (
    get_repo_topics,
    get_readme,
    get_repo_tree,
    get_file_content,
)


def extract_metadata(repo: dict):
    """
    GitHub Repository 메타데이터 + topics + README 추출
    """

    owner = repo["owner"]["login"]
    name = repo["name"]

    topics = get_repo_topics(owner, name)
    readme = get_readme(owner, name)

    if not readme:  # README 없는 경우 스킵
        print(f"README 없음 → 건너뜀: {owner}/{name}")
        return None

    return {
        "repo_name": name,
        "full_name": repo["full_name"],
        "url": repo["html_url"],
        "description": repo.get("description") or "",
        "stars": repo.get("stargazers_count", 0),
        "language": repo.get("language") or "",
        "topics": topics,
        "readme": readme,
    }


def extract_key_files(
    owner: str, repo: str, max_files: int = 20, max_length: int = 1000
):
    """
    전체 트리 중 중요 파일만 필터링 후 내용 일부 추출
    """

    tree = get_repo_tree(owner, repo)
    if not tree:
        return {}

    # 주요 파일명/경로 패턴 정의
    key_patterns = [
        "package.json",
        "requirements.txt",
        "build.gradle",
        "pom.xml",
        "settings.py",
        "docker-compose",
        "nginx.conf",
        "controller",
        "entity",
        "schema",
        "model",
        "router",
        "App.vue",
        "App.js",
        "service",
        "repository",
        "serializer",
        "pages/",
        "components/",
        "views/",
        "store/",
        "router/",
        "Dockerfile",
        "Jenkinsfile",
    ]

    key_files = [p for p in tree if any(k in p.lower() for k in key_patterns)]
    print(f"주요 파일 {len(key_files)}개 탐색됨")

    file_contents = {}
    for path in key_files[:max_files]:
        content = get_file_content(owner, repo, path)
        if content:
            file_contents[path] = content[:max_length]

    return file_contents
