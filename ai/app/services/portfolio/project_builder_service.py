from typing import Dict, Any
from app.schemas.portfolio.portfolio_normalize_schema import NormalizedRepoSchema
from app.schemas.portfolio.portfolio_analysis_schema import AnalysisSchema
from app.schemas.portfolio.portfolio_schema import (
    ProjectSchema,
    ProjectPeriod,
    ProjectTeam,
    ProjectContribution,
    ProjectTechStack,
    TroubleshootingItem,
)


def _extract_team_info(
    normalized: NormalizedRepoSchema, analysis: AnalysisSchema
) -> ProjectTeam:
    """
    팀원 수 추론 로직
    """
    members = normalized.contributors if normalized.contributors > 0 else 1

    return ProjectTeam(
        members=members, role=analysis.role  # backend / frontend / ai / devops
    )


def _extract_tech_stack(
    normalized: NormalizedRepoSchema, analysis: AnalysisSchema
) -> ProjectTechStack:
    """
    언어 및 파일 타입 기반으로 기술 스택 추출
    """

    languages = list(normalized.languages.keys())

    frameworks = []
    if "java" in normalized.languages:
        frameworks.append("Spring Boot")
    if "python" in normalized.languages:
        frameworks.append("FastAPI")
    if any(ext in ["js", "jsx", "tsx", "ts"] for ext in analysis.major_file_types):
        frameworks.append("React")

    databases = []
    keywords = normalized.readme_keywords + analysis.major_file_types
    if any(k in ["sql", "mysql"] for k in keywords):
        databases.append("MySQL")
    if "redis" in keywords:
        databases.append("Redis")
    if "yml" in analysis.major_file_types:
        databases.append("Elasticsearch")

    devops = []
    if any(d in ["docker", "infra"] for d in analysis.major_directories):
        devops.append("Docker")
    if any(ext in ["yaml", "yml"] for ext in analysis.major_file_types):
        devops.append("Jenkins or CI/CD")
    if any("nginx" in k for k in normalized.readme_keywords):
        devops.append("Nginx")

    return ProjectTechStack(
        languages=languages,
        frameworks=frameworks,
        databases=databases,
        devops=devops,
    )


def _extract_contribution(
    normalized: NormalizedRepoSchema, analysis: AnalysisSchema
) -> ProjectContribution:
    """
    기여도는 analysis.contribution.score 기반으로 변환
    score → rate(%)로 단순 매핑
    """
    score = analysis.contribution.score

    # 단순 점수 → 비율
    rate = 90 if score > 300 else 70 if score > 150 else 40 if score > 50 else 20

    return ProjectContribution(rate=rate, highlights=[])


def build_project_period(normalized: NormalizedRepoSchema) -> ProjectPeriod:
    return ProjectPeriod(
        start_date=normalized.repo_period.start,
        end_date=normalized.repo_period.end,
    )


def build_troubleshooting(llm_output: Dict[str, Any]):
    items = []
    for t in llm_output.get("troubleshooting", []):
        try:
            items.append(
                TroubleshootingItem(
                    problem=t.get("problem", ""),
                    analysis=t.get("analysis", ""),
                    solution=t.get("solution", ""),
                    result=t.get("result", ""),
                )
            )
        except:
            continue
    return items


def build_portfolio_json(
    normalized: NormalizedRepoSchema,
    analysis: AnalysisSchema,
    llm_output: Dict[str, Any],
) -> ProjectSchema:
    """
    LLM + 분석 데이터 → 최종 프로젝트 생성
    """
    project_period = build_project_period(normalized)
    project_team = _extract_team_info(normalized, analysis)
    project_contribution = _extract_contribution(normalized, analysis)
    tech_stack = _extract_tech_stack(normalized, analysis)
    troubleshooting = build_troubleshooting(llm_output)

    return ProjectSchema(
        title=llm_output.get("title", normalized.repo_name),
        summary=llm_output.get("summary", normalized.description or ""),
        period=project_period,
        team=project_team,
        contribution=project_contribution,
        tech_stack=tech_stack,
        responsibilities=llm_output.get("responsibilities", []),
        troubleshooting=troubleshooting,
        achievements=llm_output.get("achievements", []),
        learning_points=llm_output.get("learning_points", []),
    )
