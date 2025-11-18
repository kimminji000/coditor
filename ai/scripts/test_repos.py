import os
import sys
from app.services.github_auth_service import get_decrypted_github_token
from app.services.github.github_client import GitHubClient


sys.path.append(os.path.dirname(os.path.dirname(__file__)))


def main():
    if len(sys.argv) < 2:
        print("사용법: python test_repos.py <userUuid>")
        return

    user_uuid = sys.argv[1]
    print(f"[Test] 입력된 userUuid: {user_uuid}")

    # 1) 깃허브 토큰 조회
    try:
        github_token = get_decrypted_github_token(user_uuid)
        print("[Test] GitHub 토큰 조회 성공")
    except Exception as e:
        print(f"[Error] GitHub 토큰 조회 실패: {e}")
        return

    # 2) Client 생성
    client = GitHubClient(github_token)
    print("[Test] GitHubClient 생성 완료")

    # 3) 사용자 정보 조회
    try:
        user_info = client.get_authenticated_user()
        username = user_info["login"]
        print(f"[Test] GitHub 사용자 조회 성공: {username}")
    except Exception as e:
        print(f"[Error] GitHub 사용자 조회 실패: {e}")
        return

    # 4) 전체 저장소 조회
    try:
        repos = client.get_my_repos(per_page=100)
        print(f"[Test] 전체 저장소 개수: {len(repos)}")
    except Exception as e:
        print(f"[Error] 전체 저장소 조회 실패: {e}")
        return

    # 5) 결과 출력
    print("\n=== 전체 저장소 목록 ===")
    for repo in repos:
        print("-", repo["name"])

    print("\n[Test] 완료!")


if __name__ == "__main__":
    main()
