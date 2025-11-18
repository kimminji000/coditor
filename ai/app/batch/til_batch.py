from apscheduler.schedulers.asyncio import AsyncIOScheduler
from app.services.github.github_repo_service import ensure_repo_exists
from app.services.til.til_generator import generate_kpt
from app.services.til.til_markdown import render_markdown
from app.services.til.til_uploader import upload_til_to_github
from app.services.github_auth_service import get_decrypted_github_token
from app.services.tsl.tsl_generator import generate_tsl
from app.services.tsl.tsl_markdown import tsl_to_markdown
from app.services.tsl.tsl_uploader import upload_tsl_to_github
from app.services.user_service import get_all_user_uuids


async def run_daily_kpt_and_tsl():
    """
    전체 유저에 대해:
    - 오늘 대화 로그 기반 KPT 생성 & 업로드
    - 오늘 문제 로그 기반 TSL 생성 & 업로드
    """
    users = get_all_user_uuids()

    for u in users:
        print(u)
        token = get_decrypted_github_token(u)
        repo = "coditor"
        owner = ensure_repo_exists(token, repo)

        # ----------- KPT 생성 -----------
        try:
            kpt = await generate_kpt(u, token, owner, repo)
            kpt_md = render_markdown(kpt)
            await upload_til_to_github(token, owner, repo, kpt_md)
            print(f"[KPT] {upload_til_to_github} 업로드 완료")
        except Exception as e:
            print(f"[KPT ERROR] user={u}: {e}")

        # ----------- TSL 생성 -----------
        try:
            tsl = await generate_tsl(u, token, owner, repo)
            tsl_md = tsl_to_markdown(tsl)
            await upload_tsl_to_github(token, owner, repo, tsl_md)
            print(f"[TSL] {u} 업로드 완료")
        except Exception as e:
            print(f"[TSL ERROR] user={u}: {e}")


def setup_scheduler():
    scheduler = AsyncIOScheduler()
    scheduler.add_job(run_daily_kpt_and_tsl, "cron", hour=15, minute=0)
    scheduler.start()
