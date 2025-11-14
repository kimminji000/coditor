from typing import Dict, Any
from app.schemas.portfolio.portfolio_analysis_schema import (
    AnalysisSchema,
    RoleScoreSchema,
    ContributionSchema,
    DifficultySchema,
    ActivitySchema,
)
from app.schemas.portfolio.portfolio_normalize_schema import NormalizedRepoSchema


def _score_roles(normalized: NormalizedRepoSchema) -> RoleScoreSchema:
    lang = normalized.languages or {}
    dirs = [d[0] for d in normalized.top_directories]

    backend_score = 0
    frontend_score = 0
    ai_score = 0
    devops_score = 0

    # 언어 기반
    for l, ratio in lang.items():
        if l.lower() in ["java", "kotlin"]:
            backend_score += ratio
        if l.lower() in ["python"]:
            ai_score += ratio
        if l.lower() in ["html", "css", "javascript", "typescript"]:
            frontend_score += ratio
        if l.lower() in ["dockerfile"]:
            devops_score += ratio

    # 디렉토리 기반
    for d in dirs:
        if d in ["src", "backend", "server"]:
            backend_score += 20
        if d in ["frontend", "react", "next"]:
            frontend_score += 20
        if d in ["ml", "ai", "models"]:
            ai_score += 20
        if d in ["devops", "infra", "docker"]:
            devops_score += 20

    return RoleScoreSchema(
        backend=backend_score,
        frontend=frontend_score,
        ai=ai_score,
        devops=devops_score,
    )


def _select_role(role_scores: RoleScoreSchema) -> str:
    scores = role_scores.model_dump()
    sorted_roles = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    return sorted_roles[0][0]


def _calculate_contribution(normalized: NormalizedRepoSchema) -> ContributionSchema:
    commit_count = normalized.commit_count

    if commit_count > 100:
        level = "very_high"
    elif commit_count > 70:
        level = "high"
    elif commit_count > 40:
        level = "medium"
    else:
        level = "low"

    return ContributionSchema(score=int(commit_count), level=level)


def _calculate_difficulty(normalized: NormalizedRepoSchema) -> DifficultySchema:
    langs = len(normalized.languages)
    days = normalized.repo_period.days
    diff_score = langs * 10 + days * 0.5

    if diff_score > 300:
        level = "hard"
    elif diff_score > 150:
        level = "medium"
    else:
        level = "easy"

    return DifficultySchema(score=int(diff_score), level=level)


def _calculate_activity(normalized: NormalizedRepoSchema) -> ActivitySchema:
    commits = normalized.commit_count
    days = normalized.commit_period.days or 1

    commit_density = commits / days
    score = int(commit_density * 50)

    return ActivitySchema(
        commit_density=round(commit_density, 2),
        active_days=days,
        score=score,
    )


def analyze_normalized_data(normalized: NormalizedRepoSchema) -> AnalysisSchema:
    role_scores = _score_roles(normalized)
    role = _select_role(role_scores)

    contribution = _calculate_contribution(normalized)
    difficulty = _calculate_difficulty(normalized)
    activity = _calculate_activity(normalized)

    major_languages = list(normalized.languages.keys())
    major_directories = [d[0] for d in normalized.top_directories]
    major_file_types = [f[0] for f in normalized.file_types]

    return AnalysisSchema(
        role=role,
        role_scores=role_scores,
        contribution=contribution,
        difficulty=difficulty,
        activity=activity,
        major_languages=major_languages,
        major_directories=major_directories,
        major_file_types=major_file_types,
    )
