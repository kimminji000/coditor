from typing import List, Dict
from collections import Counter
from datetime import datetime

from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage

from app.schemas.github_schema import GitHubRepoBundle
from app.schemas.portfolio.portfolio_analysis_schema import AnalysisSchema
from app.schemas.portfolio.portfolio_normalize_schema import NormalizedRepoSchema
from app.config.settings import GPT_URL, GMS_API_KEY, PORTFOLIO_MODEL
from app.schemas.portfolio.portfolio_schema import SkillSchema


def _collect_languages(projects: List[NormalizedRepoSchema]) -> Counter:
    """
    정규화된 프로젝트들에서 언어 비율을 모두 합산
    """
    counter = Counter()
    for p in projects:
        for lang, ratio in p.languages.items():
            counter[lang.lower()] += ratio
    return counter


def _collect_frameworks(analyses: List[AnalysisSchema]) -> List[str]:
    """
    언어/파일 타입 기반으로 자주 쓰는 프레임워크를 추론
    """
    items: List[str] = []

    for a in analyses:
        lower_langs = [l.lower() for l in a.major_languages]

        if "java" in lower_langs:
            items.append("Spring Boot")
        if "python" in lower_langs:
            items.append("FastAPI")

        # 프론트엔드 추론
        if any(ft in ["js", "jsx", "tsx", "ts"] for ft in a.major_file_types):
            items.append("React")

    return items


def _collect_devops_tools(
    analyses: List[AnalysisSchema],
    projects: List[NormalizedRepoSchema],
) -> List[str]:
    """
    파일 타입/디렉토리/README 키워드 기반 DevOps 관련 스택 추론
    """
    tools: List[str] = []

    for a in analyses:
        if any(ext in ["dockerfile"] for ext in a.major_file_types):
            tools.append("Docker")
        if any(ext in ["yaml", "yml"] for ext in a.major_file_types):
            tools.append("Jenkins")
        if any(d in ["infra", "devops", "docker"] for d in a.major_directories):
            tools.append("Docker")

    # README 키워드 기반
    for p in projects:
        if any("nginx" in kw.lower() for kw in p.readme_keywords):
            tools.append("Nginx")

    return tools


def _estimate_level(count: int) -> int:
    """
    언어/기술 등장 횟수(비율 합산) 기반 레벨 추정
    """
    if count > 150:
        return 5
    elif count > 80:
        return 4
    elif count > 40:
        return 3
    elif count > 10:
        return 2
    else:
        return 1


def _estimate_experience_fallback(level: int) -> float:
    """
    커밋 타임라인이 없는 기술(프레임워크/DevOps 등)에 사용하는 fallback 연차 추정
    """
    return round(level * 0.7, 1)


def _estimate_frequency(level: int) -> str:
    if level >= 4:
        return "daily"
    if level == 3:
        return "weekly"
    return "monthly"


def _estimate_confidence(level: int) -> str:
    if level >= 4:
        return "high"
    if level == 3:
        return "medium"
    return "low"


def _build_description_prompt(skill_name: str, category: str) -> str:
    return f"""
당신은 개발자 포트폴리오를 작성하는 전문가입니다.
아래 기술에 대해 포트폴리오에 넣을 짧은 설명을 작성하세요.

기술명: {skill_name}
카테고리: {category}

요구사항:
- 1~2문장으로 작성
- 구체적인 사용 맥락을 암시적으로 드러낼 것
- 너무 과장하지 말 것

출력 형식:
그냥 설명 문장만 출력 (JSON, 따옴표, 라벨 없이)
"""


llm = ChatOpenAI(base_url=f"{GPT_URL}/", api_key=GMS_API_KEY, model=PORTFOLIO_MODEL)


def _ask_llm_description(skill_name: str, category: str) -> str:

    prompt = _build_description_prompt(skill_name, category)
    response = llm.invoke([HumanMessage(content=prompt)])

    try:
        return response.content.strip()
    except Exception:
        return f"{skill_name} 관련 실무/프로젝트 경험을 보유하고 있습니다."


def _collect_language_commit_timestamps(
    normalized_projects: List[NormalizedRepoSchema],
    raw_projects: List[GitHubRepoBundle],
) -> Dict[str, List[datetime]]:

    lang_commit_map: Dict[str, List[datetime]] = {}

    ext_to_lang = {
        "py": "python",
        "java": "java",
        "kt": "kotlin",
        "js": "javascript",
        "ts": "typescript",
        "tsx": "javascript",
        "jsx": "javascript",
    }

    for idx, raw in enumerate(raw_projects):

        # ✔ BaseModel 필드 접근
        commits = raw.commits

        # ✔ NormalizedRepoSchema에서 언어 목록
        project_langs = {
            lang.lower() for lang in normalized_projects[idx].languages.keys()
        }

        for c in commits:

            # ✔ GitHubCommit(BaseModel)에서 commit dict 가져오기
            commit_info = c.commit or {}

            # ✔ 날짜 파싱
            date_str = commit_info.get("author", {}).get("date")
            if not date_str:
                continue

            try:
                commit_dt = datetime.fromisoformat(date_str.replace("Z", "+00:00"))
            except:
                continue

            # ✔ 파일 리스트 (dict list)
            files = c.files or []

            for f in files:
                filename = f.get("filename", "")
                if "." not in filename:
                    continue

                ext = filename.split(".")[-1].lower()
                lang = ext_to_lang.get(ext)

                if not lang:
                    continue

                # ✔ repo에서 사용된 언어일 때만 카운트
                if lang in project_langs:
                    lang_commit_map.setdefault(lang, []).append(commit_dt)

    return lang_commit_map


def _estimate_experience_from_commits(timestamps: List[datetime]) -> float:
    """
    언어별 commit timestamp 리스트 기반으로 실제 경험 연차 계산
    (최초 커밋일 ~ 마지막 커밋일 기준)
    """
    if not timestamps:
        return 0.3  # 최소 0.3년 (약 3~4개월)

    earliest = min(timestamps)
    latest = max(timestamps)

    days = (latest - earliest).days
    years = round(days / 365, 2)

    # 최소 0.1년 이상으로 보정
    return max(years, 0.1)


def build_user_skill(
    normalized_projects: List[NormalizedRepoSchema],
    analyses: List[AnalysisSchema],
    raw_projects: List[Dict],
) -> List[SkillSchema]:
    """
    여러 프로젝트 기반 기술 스택 분석 → 사용자의 기술능력 스키마 생성
    """

    # 언어/프레임워크/DevOps 기술 추출
    lang_counter = _collect_languages(normalized_projects)
    frameworks = _collect_frameworks(analyses)
    devops_tools = _collect_devops_tools(analyses, normalized_projects)

    # 언어별 커밋 타임라인 수집 (경험 연차 계산용)
    lang_commit_map = _collect_language_commit_timestamps(
        normalized_projects, raw_projects
    )

    # 모든 기술을 하나의 맵으로 병합
    skill_map: Dict[str, Dict] = {}

    # 언어 처리
    for lang, count in lang_counter.items():
        level = _estimate_level(count)
        skill_map[lang] = {
            "name": lang.capitalize(),
            "category": "language",
            "level": level,
            "project_refs": [],
        }

    # 프레임워크 처리
    for fw in frameworks:
        key = fw.lower()
        if key not in skill_map:
            skill_map[key] = {
                "name": fw,
                "category": "framework",
                "level": 3,
                "project_refs": [],
            }

    # DevOps 처리
    for tool in devops_tools:
        key = tool.lower()
        if key not in skill_map:
            skill_map[key] = {
                "name": tool,
                "category": "devops",
                "level": 3,
                "project_refs": [],
            }

    # 기술별 프로젝트 레퍼런스 추가
    for project, analysis in zip(normalized_projects, analyses):
        langs = project.languages.keys()
        for lang in langs:
            key = lang.lower()
            if key in skill_map:
                skill_map[key]["project_refs"].append(project.repo_name)

    # 경험 기간 / 빈도 / 자신감 / 설명 생성
    skill_items: List[SkillSchema] = []

    for key, item in skill_map.items():
        level = item["level"]

        # 언어면 커밋 타임라인 기반 연차, 아니면 heuristic 사용
        if item["category"] == "language":
            exp_years = _estimate_experience_from_commits(lang_commit_map.get(key, []))
        else:
            exp_years = _estimate_experience_fallback(level)

        freq = _estimate_frequency(level)
        conf = _estimate_confidence(level)

        description = _ask_llm_description(item["name"], item["category"])

        skill_items.append(
            SkillSchema(
                name=item["name"],
                category=item["category"],
                level=level,
                experience_years=exp_years,
                frequency=freq,
                confidence=conf,
                project_refs=item["project_refs"],
                description=description,
            )
        )

    return skill_items
