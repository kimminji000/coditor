import json, os
from app.services.llm_service import call_gpt
from app.config.settings import PROJECT_ANALYSIS_MODEL


def analyze(project_data: dict, key_files: dict):
    """
    GitHub 프로젝트 메타데이터 + 주요 파일 코드 기반으로 프로젝트 JSON 구조로 분석 수행
    """

    try:
        base_dir = os.path.dirname(os.path.dirname(__file__))
        prompt_path = os.path.join(base_dir, "prompts", "analysis_prompt.txt")

        # 프롬프트 로드
        with open(prompt_path, "r", encoding="utf-8") as f:
            base_prompt = f.read()

        full_prompt = f"""
{base_prompt}

==== GitHub Metadata ====
{json.dumps(project_data, ensure_ascii=False, indent=2)}

==== 주요 파일 목록 ====
{json.dumps(list(key_files.keys()), ensure_ascii=False, indent=2)}

==== 주요 파일 내용 ====
{json.dumps(key_files, ensure_ascii=False, indent=2)}
"""

        response_text = call_gpt(full_prompt, PROJECT_ANALYSIS_MODEL, 15000)

        # JSON 파싱
        try:
            return json.loads(response_text)
        except json.JSONDecodeError:
            print("응답이 JSON 형식이 아닙니다. 수동 검토 필요.")
            return None

    except Exception as e:
        print(f"분석 중 오류: {e}")
        return None
