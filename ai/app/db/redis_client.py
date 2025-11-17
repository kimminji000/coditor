import redis
from app.config.settings import REDIS_HOST, REDIS_PORT

try:
    redis_client = redis.StrictRedis(
        host=REDIS_HOST,
        port=REDIS_PORT,
        db=1,
        decode_responses=True,
    )

    # 테스트 연결
    redis_client.ping()
    print("Redis connection successful!")

except Exception as e:
    print("Redis connection failed:", e)
    redis_client = None
