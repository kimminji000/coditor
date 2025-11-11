import json, os
from langchain_core.prompts import PromptTemplate
from langchain_openai import ChatOpenAI
from app.schemas.project_analysis_schema import ProjectAnalysisResult
from app.config.settings import GPT_URL, GMS_API_KEY, PROJECT_ANALYSIS_MODEL


llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=PROJECT_ANALYSIS_MODEL,
).with_structured_output(ProjectAnalysisResult)


def analyze(project_data: dict, key_files: dict) -> ProjectAnalysisResult:
    """
    GitHub 프로젝트 메타데이터 + 주요 파일 코드 기반으로 프로젝트 JSON 구조로 분석 수행
    """

    try:
        # 프롬프트 로드
        base_dir = os.path.dirname(os.path.dirname(__file__))
        prompt_path = os.path.join(base_dir, "prompts", "analysis_prompt.txt")
        with open(prompt_path, "r", encoding="utf-8") as f:
            base_prompt = f.read()

        # PromptTemplate
        prompt = PromptTemplate(
            input_variables=["metadata", "file_list", "file_contents"],
            template=(
                f"{base_prompt}\n\n"
                "==== GitHub Metadata ====\n{metadata}\n\n"
                "==== 주요 파일 목록 ====\n{file_list}\n\n"
                "==== 주요 파일 내용 ====\n{file_contents}\n\n"
            ),
        )

        chain = prompt | llm

        response = chain.invoke(
            {
                "metadata": json.dumps(project_data, ensure_ascii=False, indent=2),
                "file_list": json.dumps(
                    list(key_files.keys()), ensure_ascii=False, indent=2
                ),
                "file_contents": json.dumps(key_files, ensure_ascii=False, indent=2),
            }
        )

        return response

    except Exception as e:
        print(f"분석 중 오류: {e}")
        return None
