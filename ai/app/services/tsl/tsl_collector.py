from datetime import datetime
import json
from app.db.redis_client import redis_clients


def save_troubleshooting_log(user_uuid: str, msg: str):
    today = datetime.now().strftime("%Y-%m-%d")
    key = f"trouble:{user_uuid}:{today}"

    redis = redis_clients.get_db1()

    raw = redis.get(key)
    logs = json.loads(raw) if raw else []

    logs.append({"time": datetime.now().strftime("%H:%M"), "msg": msg})

    redis.set(key, json.dumps(logs), ex=60 * 60 * 48)


def load_troubleshooting_logs(user_uuid: str):
    today = datetime.now().strftime("%Y-%m-%d")
    key = f"trouble:{user_uuid}:{today}"

    redis = redis_clients.get_db1()
    
    raw = redis.get(key)
    return json.loads(raw) if raw else []
