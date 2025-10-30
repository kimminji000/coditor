import os
import json
from typing import List, Optional
from pydantic import BaseModel, Field, ValidationError
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


# 결과 스키마
class FeedbackResult(BaseModel):
    idea_id: Optional[int] = Field(None, description="원 아이디어 ID")
    summary: str = Field(..., description="아이디어 한줄 요약")
    strengths: List[str] = Field(..., description="장점 리스트")
    weaknesses: List[str] = Field(..., description="보완점 리스트")
    tech_stack: List[str] = Field(..., description="추천 기술스택")
    risks: List[str] = Field(..., description="리스크 항목")
    score: int = Field(..., ge=0, le=100, description="총점 0~100")


SYSTEM_PROMPT = """
너는 제품 기획/백엔드 아키텍처 리뷰어다.
입력된 아이디어를 실전 관점(문제정의, 가치, 기술실현성, 리스크)으로 평가하라.
출력은 반드시 JSON 객체 하나로만, 아래 스키마에 맞춰라:
{
    "idea_id": number|null,
    "summary": string,
    "strengths": string[],
    "weaknesses": string[],
    "tech_stack": string[],
    "risks": string[],
    "score": number
}
점수는 0~100, 구체적이고 실행가능한 피드백 위주로 작성하라.
"""

USER_TEMPLATE = """
[아이디어 ID]
{idea_id}

[아이디어 제목]
{title}

[아이디어 내용]
{content}
"""


def _build_user_message(idea_data: dict) -> str:
    return USER_TEMPLATE.format(
        idea_id=idea_data.get("id"),
        title=idea_data.get("title", ""),
        content=idea_data.get("content", ""),
    )


async def analyze_idea(idea_data: dict) -> dict:
    """
    Kafka로 받은 아이디어를 LLM으로 분석해 표준 스키마로 반환.
    실패 시 최소 안전값으로 폴백.
    """
    model = os.getenv("LLM_MODEL")
    try:
        resp = client.chat.completions.create(
            model=model,
            temperature=float(os.getenv("LLM_TEMPERATURE")),
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": _build_user_message(idea_data)},
            ],
        )

        raw = resp.choices[0].message.content
        data = json.loads(raw)

        if "idea_id" not in data or data["idea_id"] is None:
            data["idea_id"] = idea_data.get("id")

        validated = FeedbackResult(**data)
        return validated.model_dump()

    except (ValidationError, json.JSONDecodeError):
        content = idea_data.get("content", "")
        return FeedbackResult(
            idea_id=idea_data.get("id"),
            summary=content[:80] + ("..." if len(content) > 80 else ""),
            strengths=["아이디어가 명확하다"],
            weaknesses=["목표 사용자와 KPI가 불명확"],
            tech_stack=["FastAPI", "Kafka", "PostgreSQL", "Qdrant", "Docker"],
            risks=["데이터 수집 난이도", "운영비 증가", "프라이버시 이슈"],
            score=60,
        ).model_dump()
    except Exception as e:
        return {
            "idea_id": idea_data.get("id"),
            "summary": "분석 실패",
            "strengths": [],
            "weaknesses": [f"LLM 호출 오류: {type(e).__name__}"],
            "tech_stack": [],
            "risks": [],
            "score": 0,
        }
