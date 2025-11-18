# batch/worker.py

import asyncio
import aio_pika
import httpx
import json
import os
import sys

# --- (중요!) Python 경로 설정 ---
# worker.py의 위치: ai/app/batch/worker.py
# 목표: ai 폴더를 sys.path에 추가
current_file = os.path.abspath(__file__)  # ai/app/batch/worker.py
batch_dir = os.path.dirname(current_file)  # ai/app/batch
app_dir = os.path.dirname(batch_dir)  # ai/app
project_root = os.path.dirname(app_dir)  # ai

if project_root not in sys.path:
    sys.path.insert(0, project_root)
# ------------------------------

from app.config.settings import GITHUB_API, HEADERS, RABBITMQ_URL
from app.services import user_analysis_llm_service
from app.services.mq_service import ANALYSIS_QUEUE_NAME

from app.db.session import SessionLocal  # FastAPI가 사용하는 것과 '동일한' SessionLocal
# SQLAlchemy가 모든 모델을 인식할 수 있도록 models 패키지 전체를 import
import app.models  # 모든 모델을 Base에 등록하기 위해 필요
from app.models import User, ChatSession, ChatMessage  # 모든 모델을 명시적으로 import
from app.schemas.user_analsis_schema import UserAnalysisResult # LLM 반환 타입


# --- 느린 M개의 커밋 분석 ---
async def run_slow_commit_analysis(client: httpx.AsyncClient, commit_list_m: list):
    """M개의 커밋 SHA를 순회하며 상세 분석 (가장 느린 작업)"""
    print(f"--- [Worker] 느린 커밋 분석 시작... (총 {len(commit_list_m)}개) ---")
    
    all_commit_details = [] # (신규) 모든 커밋 상세 정보를 저장할 리스트
    batch_size = 50 # 한 번에 50개씩
    pause_seconds = 3 # 배치 사이 3초 대기

    for i in range(0, len(commit_list_m), batch_size):
        batch = commit_list_m[i:i+batch_size]
        tasks = []
        
        for repo_full_name, commit_sha in batch:
            tasks.append(
                client.get(f"{GITHUB_API}/repos/{repo_full_name}/commits/{commit_sha}", headers=HEADERS)
            )
        
        print(f"--- [Worker] {i+1}~{i+len(batch)} 배치 처리... ---")
        responses = await asyncio.gather(*tasks, return_exceptions=True) # ⬅️ (수정) 결과를 변수에 저장
        
        # (신규) API 호출 결과를 파싱해서 저장
        for res in responses:
            if isinstance(res, httpx.Response) and res.status_code == 200:
                all_commit_details.append(res.json())
            elif isinstance(res, Exception):
                print(f"Warning: 커밋 상세 API 호출 실패: {res}")
            elif isinstance(res, httpx.Response):
                print(f"Warning: 커밋 상세 API 비정상 응답 ({res.status_code}): {res.text}")
        
        if i + batch_size < len(commit_list_m):
            await asyncio.sleep(pause_seconds) # API 제한을 피하기 위해 대기

    print(f"--- [Worker] 커밋 상세 분석 완료. (총 {len(all_commit_details)}개 수집) ---")

    # 여기서 all_commit_details 리스트를 실제 집계합니다.
    tech_summary = {}
    commit_message_summary = {"Refactor": 0, "Fix": 0, "Feat": 0, "Docs": 0, "Others": 0}

    for commit_data in all_commit_details:
        # 1. 파일 확장자 집계
        for file in commit_data.get('files', []):
            filename = file.get('filename', '')
            if '.' in filename:
                ext = "." + filename.split('.')[-1]
                tech_summary[ext] = tech_summary.get(ext, 0) + 1

        # 2. 커밋 메시지 집계 (간단한 예시)
        message = commit_data.get('commit', {}).get('message', '').lower()
        if message.startswith('feat'): commit_message_summary["Feat"] += 1
        elif message.startswith('fix'): commit_message_summary["Fix"] += 1
        elif message.startswith('refactor'): commit_message_summary["Refactor"] += 1
        elif message.startswith('docs'): commit_message_summary["Docs"] += 1
        else: commit_message_summary["Others"] += 1

    # 집계된 기술 데이터 반환
    technical_data = {
        "tech_summary": tech_summary,
        "commit_message_summary": commit_message_summary
    }

    print(f"--- [Worker] 데이터 집계 완료 ---")
    return technical_data


def save_report_to_db(user_uuid_str: str, report_model: UserAnalysisResult):
    """
    LLM이 반환한 Pydantic 모델을 받아 users 테이블의 git_analysis 컬럼에 저장합니다.
    UUID로 사용자를 찾아서 업데이트합니다.
    """
    print(f"--- [DB] UUID '{user_uuid_str}'의 git_analysis 저장 시작...")
    db = SessionLocal()

    try:
        # UUID 문자열을 bytes로 변환
        import uuid as uuid_lib
        user_uuid_bytes = uuid_lib.UUID(user_uuid_str).bytes

        # UUID로 User 찾기
        user = db.query(User).filter(User.uuid == user_uuid_bytes).first()

        if not user:
            print(f"--- [DB] ⚠️ User with UUID '{user_uuid_str}' not found in database ---")
            return

        # LLM 분석 결과를 JSON 문자열로 변환하여 git_analysis 컬럼에 저장
        user.git_analysis = report_model.model_dump_json(indent=2)

        # 커밋
        db.commit()
        db.refresh(user)

        print(f"--- [DB] '{user.nickname}' git_analysis 저장 완료 (UUID: {user_uuid_str}) ---")

    except ValueError as ve:
        print(f"--- [DB] ⚠️ Invalid UUID format: {ve} ---")
    except Exception as e:
        print(f"--- [DB] ⚠️ 저장 실패: {e} ---")
        db.rollback()
        import traceback
        traceback.print_exc()
    finally:
        db.close()

    
async def main():
    """워커 메인 함수: RabbitMQ에 연결하고 메시지를 기다립니다."""
    connection = await aio_pika.connect_robust(RABBITMQ_URL)
    channel = await connection.channel()
    
    queue = await channel.declare_queue(ANALYSIS_QUEUE_NAME, durable=True)
    await channel.set_qos(prefetch_count=1) 
    
    print("--- [Worker] 작업 대기 중... ('app' 모듈 로드 성공) ---")

    async with queue.iterator() as queue_iter:
        async for message in queue_iter:
            async with message.process():
                try:
                    job_data = json.loads(message.body.decode('utf-8'))
                    user_uuid = job_data.get("user_uuid")
                    username = job_data.get("username")
                    print(f"--- [Worker] 작업 수신: {username} (UUID: {user_uuid}, Job: {job_data.get('job_id')}) ---")

                    async with httpx.AsyncClient(timeout=60.0) as client:

                        # 느린 커밋 분석 실행
                        tech_data = await run_slow_commit_analysis(
                            client,
                            job_data.get("v2_commit_list_m", [])
                        )

                        # 모든 데이터 합치기
                        final_raw_data = {
                            "phase1_data": job_data.get("phase1_data", {}),
                            "phase3_data": job_data.get("phase3_data", {}),
                            "technical_data": tech_data
                        }

                        # LLM 호출
                        print(f"--- [Worker] LLM 분석 시작: {username} ---")
                        final_report = await user_analysis_llm_service.analyze_user(
                            username=username,
                            phase1_data=final_raw_data["phase1_data"],
                            phase3_data=final_raw_data["phase3_data"], 
                            technical_data=tech_data
                        )

                        if final_report:
                            # DB에 최종 리포트 저장 (UUID 기준)
                            save_report_to_db(user_uuid, final_report)
                            print(f"--- [Worker] ✅ 분석 완료 및 저장: {username} (UUID: {user_uuid}) ---")
                        else:
                            print(f"--- [Worker] ⚠️ LLM 분석 결과가 없습니다: {username} ---")

                except Exception as e:
                    print(f"--- [Worker] ⚠️ 작업 처리 실패: {e} ---")
                    import traceback
                    traceback.print_exc()


if __name__ == "__main__":
    asyncio.run(main())