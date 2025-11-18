import json, os
# from langchain_core.prompts import PromptTemplate
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI # (A님의 예제와 동일)
from ..config.settings import GPT_URL, GMS_API_KEY, USER_ANALYSIS_MODEL # (설정 파일에서 가져오기)

from ..schemas.user_analsis_schema import UserAnalysisResult

# LLM 정의 (Structured Output 바인딩)
llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=USER_ANALYSIS_MODEL,
    temperature=0.1 # 분석 작업이므로 일관성을 위해 0에 가깝게 설정
).with_structured_output(UserAnalysisResult)


# 시스템 프롬프트 로드
try:
    base_dir = os.path.dirname(os.path.dirname(__file__)) # /ssarchive_analyzer
    prompt_path = os.path.join(base_dir, "prompts", "user_analysis_prompt.txt")
    with open(prompt_path, "r", encoding="utf-8") as f:
        USER_ANALYSIS_PROMPT = f.read()
except FileNotFoundError:
    print("Error: 'prompts/user_analysis_prompt.txt' 파일을 찾을 수 없습니다.")
    USER_ANALYSIS_PROMPT = "Error loading prompt." # 오류 처리


# PromptTemplate 정의
prompt = ChatPromptTemplate.from_messages([
    # (수정 1) "system" 메시지로 시스템 프롬프트(USER_ANALYSIS_PROMPT)를 전달합니다.
    #         이제 f-string으로 주입할 필요가 없습니다.
    ("system", USER_ANALYSIS_PROMPT), 
    
    # (수정 2) "human" 메시지로 실제 데이터 변수 템플릿을 전달합니다.
    ("human", 
        "==== 분석 대상 사용자 ====\n{username}\n\n"
        "==== 1단계: 광범위/누적 데이터 (JSON) ====\n{phase1_data}\n\n"
        "==== 3단계: R개 저장소 순회 분석 (JSON) ====\n{phase3_data}\n\n"
        "==== 사용자 상세 커밋 분석 ===\n{technical_data}\n\n"
        "==== 지시 ====\n"
        "위 원시 데이터를 바탕으로, Evaluation Framework에 따라 JSON 출력을 생성하세요."
        "MVP v1.5의 한계(Growth Score 불가, 모노레포 오염 가능성)를 인지하고, "
        "분석이 불가능한 항목은 'reasoning'에 'N/A' 또는 '분석 불가'로 명시하고 score는 0으로 설정하세요."
    )
])

#  LangChain 체인 정의
chain = prompt | llm

#  비동기 분석 함수
async def analyze_user(username: str, phase1_data: dict, phase3_data: dict, technical_data: dict) -> UserAnalysisResult:
    """
    수집된 GitHub 데이터를 LangChain으로 전달하여 JSON 구조로 분석을 수행합니다.
    """
    try:
        # FastAPI 환경이므로 비동기 'ainvoke' 사용
        response = await chain.ainvoke(
            {
                "username": username,
                "phase1_data": json.dumps(phase1_data, ensure_ascii=False, indent=2),
                "phase3_data": json.dumps(phase3_data, ensure_ascii=False, indent=2),
                "technical_data": json.dumps(technical_data, ensure_ascii=False, indent=2)
            }
        )
        return response

    except Exception as e:
        print(f"LLM 분석 중 오류: {e}")
        # 오류 발생 시 Pydantic 모델 대신 None이나 예외 처리가 필요할 수 있음
        return None