from pydantic import BaseModel

class ArchitectureRequest(BaseModel):
    user_uuid: str   # 사용자 식별 (토큰 복호화용)
    owner: str       # 깃허브 아이디 (예: facebook)
    repo: str        # 레포지토리 이름 (예: react)

class ArchitectureResponse(BaseModel):
    mermaid_code: str # 생성된 Mermaid 코드
    description: str  # 아키텍처에 대한 간단한 설명
