from fastapi import HTTPException
from app.db.redis_client import redis_clients
from app.utils.aes_util import decrypt


def get_decrypted_github_token(user_uuid: str) -> str | None:
    """
    Redis에서 user_uuid로 암호화된 깃허브 토큰을 가져와 복호화합니다.
    [개선] 토큰이 없거나 복호화 실패 시 에러 대신 None을 반환하여,
    서버 토큰으로 폴백(fallback)되도록 합니다.
    """
    redis = redis_clients.get_db0()
    
    if redis is None:
        print("⚠️ Redis 연결 실패. GitHub 인증을 건너뛰고 None을 반환합니다.")
        return None  # 에러 대신 None 반환

    redis_key = f"github:token:{user_uuid}"

    # 1. Redis에서 암호화된 토큰 조회
    encrypted_token = redis.get(redis_key)

    if not encrypted_token:
        print(
            f"[GitHub Auth] Redis에 사용자 토큰 없음: {redis_key}. 서버 토큰으로 폴백합니다."
        )
        # 에러를 발생시키지 않고 None을 반환하여 서버 토큰 사용 유도
        return None

    try:
        # 2. 토큰 복호화
        decrypted_token = decrypt(encrypted_token)
        return decrypted_token
    except Exception as e:
        print(f"[GitHub Auth] 토큰 복호화 실패: {user_uuid}, {e}")
        # 복호화 실패 시에도 None을 반환하여 서버 토큰으로 폴백
        return None
