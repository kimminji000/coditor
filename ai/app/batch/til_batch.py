from apscheduler.schedulers.asyncio import AsyncIOScheduler
from app.services.github.github_repo_service import ensure_repo_exists
from app.services.til.til_generator import generate_kpt
from app.services.til.til_markdown import render_markdown
from app.services.til.til_uploader import upload_til_to_github
from app.services.github_auth_service import get_decrypted_github_token
from app.services.user_service import get_all_user_uuids, get_github_username


async def run_daily_kpt():
    users = get_all_user_uuids()

    for u in users:
        token = get_decrypted_github_token(u)

        owner = ensure_repo_exists(token, "coditor")

        kpt = generate_kpt(u, token, owner, "coditor")

        md = render_markdown(kpt)

        upload_til_to_github(token, owner, "coditor", md)


def setup_scheduler():
    scheduler = AsyncIOScheduler()
    scheduler.add_job(run_daily_kpt, "cron", hour=23, minute=0)
    scheduler.start()
