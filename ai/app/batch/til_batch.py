from apscheduler.schedulers.asyncio import AsyncIOScheduler
from app.services.github.github_repo_service import ensure_repo_exists
from app.services.til.til_generator import generate_kpt
from app.services.til.til_markdown import render_markdown
from app.services.til.til_uploader import upload_til_to_github
from app.services.github_auth_service import get_decrypted_github_token
from app.services.user_service import get_all_user_uuids, get_github_username


def run_daily_kpt():
    users = get_all_user_uuids()

    for u in users:
        github_username = get_github_username(u)
        token = get_decrypted_github_token(u)

        ensure_repo_exists(token, github_username, "coditor")

        kpt_json = generate_kpt(u, token, github_username, "coditor")

        md = render_markdown(kpt_json)

        upload_til_to_github(token, github_username, "coditor", md)


def setup_scheduler():
    scheduler = AsyncIOScheduler()
    scheduler.add_job(run_daily_kpt, "cron", hour=23, minute=0)
    scheduler.start()
