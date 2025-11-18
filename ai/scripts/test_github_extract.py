import os
import sys
from app.services.github_service import search_repositories
from app.services.extract_service import extract_metadata

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))


def test_extract_metadata():
    repos = search_repositories("프로젝트", page=1, per_page=3)
    print(f"검색된 저장소 수: {len(repos)}\n")

    for repo in repos:
        print(f"=== {repo['full_name']} ===")
        meta = extract_metadata(repo)
        if not meta:
            print("→ README 없음 (건너뜀)\n")
            continue

        print("repo_name:", meta["repo_name"])
        print("language:", meta["language"])
        print("topics:", meta["topics"])
        print("readme 길이:", len(meta["readme"]) if meta["readme"] else 0)
        print("-" * 50)


if __name__ == "__main__":
    test_extract_metadata()
