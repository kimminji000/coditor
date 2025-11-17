from typing import Dict, Any, List
from datetime import datetime
from collections import Counter
import re

from app.schemas.github_schema import GitHubRepoBundle
from app.schemas.portfolio.portfolio_normalize_schema import NormalizedRepoSchema

# 확장자 → 언어 매핑
EXT_TO_LANG = {
    "py": "python",
    "java": "java",
    "kt": "kotlin",
    "js": "javascript",
    "ts": "typescript",
    "tsx": "javascript",
    "jsx": "javascript",
    "go": "go",
    "rs": "rust",
    "cpp": "cpp",
    "c": "c",
}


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


def _calculate_my_language_ratio(commits: List[dict]) -> Dict[str, int]:
    """
    내가 작성한 코드 기반 언어 비율 계산
    """
    lang_bytes = {}

    for c in commits:
        files = c.files or []
        for f in files:
            filename = f.get("filename", "")
            if "." not in filename:
                continue

            ext = filename.split(".")[-1].lower()
            lang = EXT_TO_LANG.get(ext)
            if not lang:
                continue

            additions = f.get("additions", 0)
            lang_bytes[lang] = lang_bytes.get(lang, 0) + additions

    total = sum(lang_bytes.values())
    if total == 0:
        return {}

    return {lang: round((val / total) * 100) for lang, val in lang_bytes.items()}


def _extract_top_directories(commits: List[dict]):
    """
    커밋 변경 파일 목록에서 디렉토리 패턴을 추출
    """
    dirs = []
    for c in commits:
        files = c.files or []
        for f in files:
            path = f.get("filename", "")
            if "/" in path:
                dirs.append(path.split("/")[0])
    return Counter(dirs).most_common(5)


def _extract_file_types(commits: List[dict]):
    """
    변경된 파일 확장자 추출
    """
    exts = []
    for c in commits:
        files = c.files or []
        for f in files:
            filename = f.get("filename", "")
            if "." in filename:
                exts.append(filename.split(".")[-1])
    return Counter(exts).most_common(10)


def normalize_github_bundle(raw: GitHubRepoBundle) -> NormalizedRepoSchema:
    """
    GitHub Repo Raw Bundle → 정규화된 분석 데이터
    """
    repo = raw.repo
    commits = raw.commits
    readme = raw.readme

    # Repo 정보
    created_at = _parse_datetime(repo.created_at)
    updated_at = _parse_datetime(repo.updated_at)
    repo_period = _calculate_period(created_at, updated_at)

    # 언어 비율 계산
    my_languages_ratio = _calculate_my_language_ratio(commits)

    # Commit 분석
    commit_dates = []
    commit_messages = []

    for c in commits:
        commit_info = c.commit or {}

        # 날짜 추출
        date = commit_info.get("author", {}).get("date")
        if date:
            commit_dates.append(_parse_datetime(date))

        # 메시지 추출
        message = commit_info.get("message", "")
        commit_messages.append(message)

    commit_dates = [d for d in commit_dates if d]

    commit_period = (
        _calculate_period(min(commit_dates), max(commit_dates))
        if commit_dates
        else {"start": None, "end": None, "days": 0}
    )

    # 디렉토리
    top_directories = _extract_top_directories(commits)
    file_types = _extract_file_types(commits)

    # README 분석
    readme_keywords = _extract_readme_keywords(readme)
    readme_length = len(readme) if readme else 0

    normalized = {
        "repo_name": repo.name,
        "description": repo.description,
        "created_at": repo.created_at,
        "updated_at": repo.updated_at,
        "repo_period": repo_period,
        "languages": my_languages_ratio,
        "commit_count": len(commits),
        "commit_messages": commit_messages,
        "commit_period": commit_period,
        "top_directories": top_directories,
        "file_types": file_types,
        "issue_count": len(raw.issues),
        "pr_count": len(raw.pull_requests),
        "contributors": [c.model_dump() for c in raw.contributors],
        "readme_length": readme_length,
        "readme_keywords": readme_keywords,
    }

    return NormalizedRepoSchema(**normalized)
