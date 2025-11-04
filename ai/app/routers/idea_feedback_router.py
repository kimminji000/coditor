from fastapi import APIRouter, HTTPException
import requests
from app.config.settings import CLAUDE_URL, GMS_API_KEY, FEEDBACK_MODEL
from app.schemas.idea_feedback_schema import IdeaRequest, IdeaFeedbackResponse

router = APIRouter(prefix="/ideas", tags=["Idea Feedback"])


@router.post("/feedback", response_model=IdeaFeedbackResponse)
def generate_idea_feedback(request: IdeaRequest):
    prompt = f"""
    다음은 사용자가 제안한 아이디어입니다.

    제목: {request.title or "없음"}
    내용: {request.description}

    요구사항:
    1. 제목이 없으면, 내용을 기반으로 명확하고 간결한 제목을 생성하세요.
    2. 제목이 이미 있다면 그대로 사용하세요.
    3. 아래 JSON 형식으로 출력하세요.
    4. JSON 외의 불필요한 설명은 절대 포함하지 마세요.

    출력 형식:
    {{
      "title": "",
      "strengths": ["", ""],
      "weaknesses": ["", ""],
      "recommendations": ["", ""],
      "potential_tech_stack": ["", ""],
      "overall_score": 0~100
    }}
    """

    headers = {
        "Content-Type": "application/json",
        "x-api-key": GMS_API_KEY,
        "anthropic-version": "2023-06-01",
    }

    data = {
        "model": FEEDBACK_MODEL,
        "max_tokens": 1024,
        "messages": [{"role": "user", "content": prompt}],
    }

    try:
        response = requests.post(f"{CLAUDE_URL}/messages", headers=headers, json=data)
        response.raise_for_status()
        result = response.json()

        content = result.get("content", [])
        text = content[0].get("text") if content else None

        if not text:
            raise HTTPException(status_code=500, detail="LLM 응답이 비어 있습니다.")

        return text

    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=500, detail=f"LLM 호출 오류: {e}")
