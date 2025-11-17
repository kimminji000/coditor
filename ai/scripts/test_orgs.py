import os
import sys

# 프로젝트 루트 추가
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT_DIR)

from app.services.github_auth_service import get_decrypted_github_token
from app.services.github.github_client import GitHubClient


def main():
    import sys

    if len(sys.argv) < 2:
        print("사용법: python -m scripts.test_orgs <userUuid>")
        return

    user_uuid = sys.argv[1]
    print(f"\n[Test] userUuid: {user_uuid}")

    # 1) 토큰 조회
    try:
        github_token = get_decrypted_github_token(user_uuid)
        print("[Test] GitHub 토큰 조회 성공")
    except Exception as e:
        print(f"[Error] GitHub 토큰 조회 실패: {e}")
        return

    # 2) Client 생성
    client = GitHubClient(github_token)

    # 3) 사용자 정보 확인
    try:
        user_info = client.get_authenticated_user()
        username = user_info["login"]
        print(f"[Test] GitHub 인증 성공: {username}")
    except Exception as e:
        print(f"[Error] 사용자 조회 실패: {e}")
        return

    # 4) Organization 목록 조회
    try:
        orgs = client.get_my_orgs()
        print(f"[Test] 참여중인 Organization 수: {len(orgs)}")
        for org in orgs:
            print(" -", org["login"])
    except Exception as e:
        print(f"[Error] Organization 목록 조회 실패: {e}")
        return

    # Organization 없으면 종료
    if not orgs:
        print("\n[Test] Organization 없음")
        return

    # 5) 각 Organization repo 조회 테스트
    print("\n=== Organization Repo 조회 테스트 ===")
    for org in orgs:
        org_login = org["login"]
        try:
            repos = client.get_org_repos(org_login, per_page=100)
            print(f"[Org:{org_login}] repo {len(repos)}개")
            for r in repos:
                print("   -", r["name"])
        except Exception as e:
            print(f"[Error] Org {org_login} 저장소 조회 실패: {e}")


if __name__ == "__main__":
    main()
