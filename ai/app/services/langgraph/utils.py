import re
from langchain_community.chat_message_histories import RedisChatMessageHistory
from app.config.settings import REDIS_URL

def get_redis_history(session_id: str):
    """Redis에서 채팅 히스토리를 가져옵니다."""
    return RedisChatMessageHistory(
        session_id=session_id, url=REDIS_URL, ttl=3600 * 24 * 3
    )


def sanitize_mermaid_code(code: str) -> str:
    """
    GMS가 생성한 Mermaid 코드의 문법 오류를 강력하게 정제합니다.
    """
    try:
        # 1. 주석(%%) 제거
        code = re.sub(r"%%.*", "", code)

        # 2. 라벨([]) 내부 정제 함수
        def clean_label(match):
            label_content = match.group(1)
            # 알파벳, 숫자, 한글, 공백을 제외한 모든 특수문자 제거
            cleaned = re.sub(r"[^a-zA-Z0-9가-힣\s]", " ", label_content)
            # 연속된 공백을 하나로 줄임
            cleaned = re.sub(r"\s+", " ", cleaned).strip()
            return f"[{cleaned}]"

        code = re.sub(r"\[(.*?)\]", clean_label, code)

        # 3. 식별자(ID) 정제 (하이픈 제거)
        definitions = re.finditer(r"(service|group)\s+([a-zA-Z0-9_-]+)", code)

        replacements = {}
        for match in definitions:
            dirty_id = match.group(2)
            if "-" in dirty_id:
                clean_id = dirty_id.replace("-", "")
                replacements[dirty_id] = clean_id

        for dirty_id, clean_id in replacements.items():
            code = code.replace(dirty_id, clean_id)

        return code

    except Exception as e:
        print(f"Sanitization Warning: {e}")
        return code
