from typing import Dict, Any, List
from datetime import datetime
from collections import Counter
import re

from app.schemas.portfolio.portfolio_normalize_schema import NormalizedRepoSchema


def _parse_datetime(dt: str) -> datetime:
    try:
        return datetime.fromisoformat(dt.replace("Z", "+00:00"))
    except:
        return None


def _calculate_period(start: datetime, end: datetime) -> Dict[str, Any]:
    if not start or not end:
        return {"start": None, "end": None, "days": 0}
    return {
        "start": start.date().isoformat(),
        "end": end.date().isoformat(),
        "days": (end - start).days,
    }


def _extract_readme_keywords(readme: str):
    if not readme:
        return []
    words = re.findall(r"[a-zA-Z]{4,}", readme)
    counter = Counter(word.lower() for word in words)
    return [w for w, _ in counter.most_common(10)]


def _extract_top_directories(commits: List[dict]):
    """
    커밋 변경 파일 목록에서 디렉토리 패턴을 추출
    """
    dirs = []
    for c in commits:
        files = c.get("files", [])
        for f in files:
            path = f.get("filename", "")
            if "/" in path:
                dirs.append(path.split("/")[0])
    return Counter(dirs).most_common(5)


def _extract_file_types(commits: List[dict]):
    """
    변경된 파일 확장자 기반 역할 근거 추출
    """
    exts = []
    for c in commits:
        files = c.get("files", [])
        for f in files:
            filename = f.get("filename", "")
            if "." in filename:
                exts.append(filename.split(".")[-1])
    return Counter(exts).most_common(10)


def _calculate_diff_stats(commits: List[dict]):
    """
    추가/삭제된 코드 라인 수 추출
    """
    additions = 0
    deletions = 0

    for c in commits:
        files = c.get("files", [])
        for f in files:
            additions += f.get("additions", 0)
            deletions += f.get("deletions", 0)

    return {
        "additions": additions,
        "deletions": deletions,
        "net_changes": additions - deletions,
    }


def normalize_github_bundle(raw: Dict[str, Any]) -> NormalizedRepoSchema:
    """
    GitHub Repo Raw Bundle → 정규화된 분석 데이터
    """
    repo = raw.get("repo", {})
    commits = raw.get("commits", [])
    issues = raw.get("issues", [])
    pull_requests = raw.get("pull_requests", [])
    languages = raw.get("languages", {})
    readme = raw.get("readme", "")

    # Repo 정보
    created_at = _parse_datetime(repo.get("created_at"))
    updated_at = _parse_datetime(repo.get("updated_at"))
    repo_period = _calculate_period(created_at, updated_at)

    # Commit 분석
    commit_dates = []
    commit_messages = []

    for c in commits:
        date = c.get("commit", {}).get("author", {}).get("date")
        if date:
            commit_dates.append(_parse_datetime(date))
        commit_messages.append(c.get("commit", {}).get("message", ""))

    commit_dates = [d for d in commit_dates if d]

    commit_period = (
        _calculate_period(min(commit_dates), max(commit_dates))
        if commit_dates
        else {"start": None, "end": None, "days": 0}
    )

    # 변경 파일 기반 분석
    top_directories = _extract_top_directories(commits)
    file_types = _extract_file_types(commits)
    diff_stats = _calculate_diff_stats(commits)

    # Contributors
    contributors = len(
        {c.get("author", {}).get("login") for c in commits if c.get("author")}
    )

    # 언어 비율 계산
    total_bytes = sum(languages.values()) if languages else 0
    language_ratio = (
        {lang: round((val / total_bytes) * 100) for lang, val in languages.items()}
        if total_bytes > 0
        else {}
    )

    # README 분석
    readme_keywords = _extract_readme_keywords(readme)
    readme_length = len(readme) if readme else 0

    normalized = {
        "repo_name": repo.get("name"),
        "description": repo.get("description"),
        "created_at": repo.get("created_at"),
        "updated_at": repo.get("updated_at"),
        "repo_period": repo_period,
        "languages": language_ratio,
        "commit_count": len(commits),
        "commit_messages": commit_messages,
        "commit_period": commit_period,
        "top_directories": top_directories,
        "file_types": file_types,
        "diff_stats": diff_stats,
        "issue_count": len(issues),
        "pr_count": len(pull_requests),
        "contributors": contributors,
        "readme_length": readme_length,
        "readme_keywords": readme_keywords,
    }

    return NormalizedRepoSchema(**normalized)
