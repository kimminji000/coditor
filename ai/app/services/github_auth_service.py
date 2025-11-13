import redis
from fastapi import HTTPException
from app.config.settings import REDIS_URL
from app.utils.aes_util import decrypt

# Redis 클라이언트 초기화
# decode_responses=True로 설정해야 Redis에서 문자열(str)로 반환됨
try:
    redis_client = redis.from_url(REDIS_URL, decode_responses=True)
    redis_client.ping()
    print("🔑  GitHub Auth Service: Redis 연결 성공")
except Exception as e:
    print(f"❌  GitHub Auth Service: Redis 연결 실패: {e}")
    redis_client = None


def get_decrypted_github_token(user_uuid: str) -> str:
    """
    Redis에서 user_uuid로 암호화된 깃허브 토큰을 가져와 복호화합니다.
    """
    if redis_client is None:
        raise HTTPException(status_code=500, detail="Redis 서버에 연결할 수 없습니다.")

    redis_key = f"github:token:{user_uuid}"

    # 1. Redis에서 암호화된 토큰 조회
    encrypted_token = redis_client.get(redis_key)

    if not encrypted_token:
        print(f"[GitHub Auth] Redis에서 토큰을 찾을 수 없음: {redis_key}")
        # 401 Unauthorized가 더 적절한 상태 코드
        raise HTTPException(
            status_code=401, detail="GitHub 토큰을 찾을 수 없습니다. 다시 로그인하세요."
        )

    try:
        # 2. 토큰 복호화
        decrypted_token = decrypt(encrypted_token)
        return decrypted_token
    except Exception as e:
        print(f"[GitHub Auth] 토큰 복호화 실패: {user_uuid}, {e}")
        # 복호화 실패 시 토큰이 유효하지 않음
        raise HTTPException(status_code=401, detail="GitHub 토큰이 유효하지 않습니다.")
