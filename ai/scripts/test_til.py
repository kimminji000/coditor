import sys
import json
from datetime import datetime

from app.services.github_auth_service import get_decrypted_github_token
from app.services.til.til_collector import save_daily_chatlog, add_kpt_candidate
from app.services.til.til_commit_fetcher import fetch_today_commits
from app.services.til.til_generator import generate_kpt
from app.services.til.til_markdown import render_markdown
from app.services.til.til_uploader import upload_til_to_github


def main():
    if len(sys.argv) != 4:
        print("사용법: python -m scripts.test_til_flow <user_uuid> <owner> <repo>")
        sys.exit(1)

    user_uuid = sys.argv[1]
    owner = sys.argv[2]
    repo = sys.argv[3]
    token = get_decrypted_github_token(user_uuid)

    today = datetime.now().strftime("%Y-%m-%d")

    print(f"\n=== [1] Redis에 테스트 로그 저장 ===")
    save_daily_chatlog(user_uuid, "user", "오늘 테스트 대화입니다.")
    save_daily_chatlog(user_uuid, "assistant", "네, 테스트 대화에 대한 답변입니다.")
    add_kpt_candidate(user_uuid, "keep", "테스트 Keep 메시지")
    add_kpt_candidate(user_uuid, "problem", "테스트 Problem 메시지")
    add_kpt_candidate(user_uuid, "try", "테스트 Try 메시지")
    print("Redis 저장 완료")

    print(f"\n=== [2] GitHub 오늘 커밋 가져오기 ===")
    commits = fetch_today_commits(token, owner, repo)
    print(json.dumps(commits, indent=2, ensure_ascii=False))

    print(f"\n=== [3] KPT 생성 ===")
    kpt = generate_kpt(user_uuid, token, owner, repo)
    print("KPT 결과:", kpt.model_dump() if kpt else None)

    print(f"\n=== [4] Markdown 렌더링 ===")
    md = render_markdown(kpt)
    print(md)

    print(f"\n=== [5] GitHub 업로드 ===")
    resp = upload_til_to_github(token, owner, repo, md)
    print("status:", resp.status_code)
    print(resp.json())

    if resp.status_code in (200, 201):
        print("\n🎉 테스트 성공! GitHub에 파일이 업로드되었습니다.")
    else:
        print("\n⚠️ 업로드 실패. GitHub API 응답을 확인하세요.")


if __name__ == "__main__":
    main()
