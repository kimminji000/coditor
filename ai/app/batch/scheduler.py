from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger
from datetime import datetime
from app.batch.ingest_pipeline import run_daily_ingest
import traceback


def run_safe_ingest():
    """
    예외 발생 시에도 스케줄러가 죽지 않도록 보호 래퍼
    """
    print(f"[{datetime.now()}] 프로젝트 데이터 자동 수집 시작")
    try:
        run_daily_ingest("프로젝트", pages_per_day=1)
        print(f"[{datetime.now()}] 데이터 수집 완료")
    except Exception as e:
        print(f"[{datetime.now()}] 데이터 수집 중 오류 발생: {e}")
        traceback.print_exc()


def start_scheduler():
    """
    매일 새벽 2시에 자동 실행되는 APScheduler 설정
    """
    scheduler = BackgroundScheduler(timezone="Asia/Seoul")

    scheduler.add_job(
        func=run_safe_ingest,
<<<<<<< HEAD
        trigger=CronTrigger(hour=3, minute=00),
=======
        trigger=CronTrigger(hour=17, minute=0),
>>>>>>> b0e82f30f3f14de111e2aa09cfcf60633863d9a3
        id="daily_project_data_ingest_job",
        replace_existing=True,
        max_instances=1,
    )

    scheduler.start()
    print("APScheduler 시작")
    return scheduler
