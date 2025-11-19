from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger
from datetime import datetime
from app.batch.ingest_pipeline import run_daily_ingest
import traceback
from app.db.redis_client import redis_clients


def run_safe_ingest():
    """
    예외 발생 시에도 스케줄러가 죽지 않도록 보호 래퍼
    """
    print(f"[{datetime.now()}] 프로젝트 데이터 자동 수집 시작")
    try:
        redis = redis_clients.get_db1()

        # Redis에서 마지막 페이지 읽기
        last_page = redis.get("ingest_last_page")
        if last_page:
            last_page = int(last_page)
        else:
            last_page = 1

        pages_per_day = 10

        # ingest 실행
        run_daily_ingest(
            query="프로젝트",
            start_page=last_page,
            pages_per_day=pages_per_day,
        )

        # 다음 시작 페이지 갱신
        new_last_page = last_page + pages_per_day
        redis.set("ingest_last_page", new_last_page)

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
        trigger=CronTrigger(hour=16, minute=40),
        id="daily_project_data_ingest_job",
        replace_existing=True,
        max_instances=1,
    )

    scheduler.start()
    print("APScheduler 시작")
    return scheduler
