import redis
from app.config.settings import REDIS_HOST, REDIS_PORT


class RedisClients:
    def __init__(self):
        # DB0 → GitHub OAuth Token 저장
        self.db0 = redis.StrictRedis(
            host=REDIS_HOST,
            port=REDIS_PORT,
            db=0,
            decode_responses=True,
        )

        # DB1 → KPT / TSL / ChatLog 저장
        self.db1 = redis.StrictRedis(
            host=REDIS_HOST,
            port=REDIS_PORT,
            db=1,
            decode_responses=True,
        )

        # 연결 테스트
        try:
            self.db0.ping()
            self.db1.ping()
            print("Redis DB0/DB1 connection successful!")
        except Exception as e:
            print("Redis connection failed:", e)

    def get_db0(self):
        return self.db0

    def get_db1(self):
        return self.db1


redis_clients = RedisClients()
