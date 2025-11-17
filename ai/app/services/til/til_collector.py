import json
from datetime import datetime
from app.db.redis_client import redis_client


def save_daily_chatlog(user_uuid: str, role: str, msg: str):
    today = datetime.now().strftime("%Y-%m-%d")
    key = f"chatlog:{user_uuid}:{today}"

    raw = redis_client.get(key)
    logs = json.loads(raw) if raw else []

    logs.append({"role": role, "time": datetime.now().strftime("%H:%M"), "msg": msg})

    redis_client.set(key, json.dumps(logs), ex=60 * 60 * 48)


def add_kpt_candidate(user_uuid: str, category: str, msg: str):
    today = datetime.now().strftime("%Y-%m-%d")
    key = f"kpt:candidates:{user_uuid}:{today}"

    raw = redis_client.get(key)
    data = json.loads(raw) if raw else {"keep": [], "problem": [], "try": []}

    data[category].append({"time": datetime.now().strftime("%H:%M"), "msg": msg})

    redis_client.set(key, json.dumps(data), ex=60 * 60 * 48)
