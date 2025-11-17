import json
import os
from fastapi import HTTPException
from app.schemas.portfolio.portfolio_schema import PortfolioSchema
from app.services.github.github_repo_service import ensure_repo_exists
from app.services.github_auth_service import get_decrypted_github_token
from app.services.github.github_client import GitHubClient
from app.services.github.repo_fetcher import fetch_repo_bundle
from app.services.portfolio.github_upload_service import upload_portfolio_to_github
from app.services.portfolio.portfolio_markdown_service import portfolio_to_markdown
from app.services.portfolio.project_normalize_service import normalize_github_bundle
from app.services.portfolio.project_analysis_service import analyze_normalized_data
from app.services.portfolio.project_llm_service import run_portfolio_llm_analysis
from app.services.portfolio.project_builder_service import build_portfolio_json
from app.services.portfolio.profile_service import build_user_profile
from app.services.portfolio.skill_service import build_user_skill
from datetime import datetime


def generate_portfolio_background(userUuid: str):
    """
    실제 포트폴리오 생성 전체 프로세스 (비동기)
    """
    print(f"[Background] 포트폴리오 생성 시작: {userUuid}")

    # GitHub Token
    try:
        github_token = get_decrypted_github_token(userUuid)
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"GitHub 토큰 조회 실패: {e}")

    # GitHub Client 생성
    client = GitHubClient(github_token)
    print("[Portfolio] GitHubClient 생성 완료")

    # GitHub 사용자 정보
    try:
        user_info = client.get_authenticated_user()
        github_username = user_info["login"]
        print(f"[Portfolio] GitHub 사용자 조회 완료: {github_username}")
    except Exception as e:
        print(f"[Portfolio] GitHub 사용자 조회 실패: {e}")
        raise HTTPException(status_code=500, detail=f"GitHub 사용자 조회 실패: {e}")

    # GitHub 전체 저장소
    try:
        repos = client.get_my_repos(per_page=100)
        repos = [
            r
            for r in repos
            if (r.get("name") if isinstance(r, dict) else r.name).lower() != "coditor"
        ]
        print(f"[Portfolio] 전체 저장소 {len(repos)}개 조회 완료")

        print("\n=== 전체 저장소 목록 ===")
        for r in repos:
            repo_name = r.get("name") if isinstance(r, dict) else r.name
            print(f"- {repo_name}")
    except Exception as e:
        print(f"[Portfolio] GitHub Repos 조회 실패: {e}")
        raise HTTPException(status_code=500, detail=f"GitHub Repos 조회 실패: {e}")

    # 저장소가 없으면 빈 포트폴리오 반환
    if not repos:
        print("[Portfolio] 저장소 없음, 빈 포트폴리오 반환 ")
        return

    bundles_all = []  # 전체원본 데이터
    projects = []  # 전체 프로젝트 단위 포트폴리오
    normalized_all = []  # 전체 정규화 데이터
    analysis_all = []  # 전체 분석 데이터

    for repo in repos:
        print("-", repo["name"])
        repo_name = repo["name"]
        owner = repo["owner"]["login"]
        print(f"\n[Portfolio] --- 분석 시작: {repo_name} ---")

        try:
            # GitHub 원본 데이터 수집
            bundle = fetch_repo_bundle(owner, repo_name, github_username, github_token)
            print(f"[Portfolio] Repo bundle 수집 완료: {repo_name}")
            bundles_all.append(bundle)

            # 정규화
            print(f"[Portfolio] 정규화 시작: {repo_name}")
            normalized = normalize_github_bundle(bundle)
            print(f"[Portfolio] 정규화 완료: {repo_name}")
            normalized_all.append(normalized)

            # 정량 분석
            print(f"[Portfolio] 정량 분석 시작: {repo_name}")
            analysis = analyze_normalized_data(normalized)
            print(f"[Portfolio] 정량 분석 완료: {repo_name}")
            analysis_all.append(analysis)

            # LLM 기반 분석
            print(f"[Portfolio] LLM 분석 시작: {repo_name}")
            llm_output = run_portfolio_llm_analysis(normalized, analysis)
            print(f"[Portfolio] LLM 분석 완료: {repo_name}")

            # 프로젝트 단위 포트폴리오 JSON 생성
            print(f"[Portfolio] 프로젝트 JSON 생성 시작: {repo_name}")
            project_json = build_portfolio_json(
                normalized, analysis, llm_output, github_username
            )
            projects.append(project_json)
            print(f"[Portfolio] 프로젝트 JSON 생성 완료: {repo_name}")

        except Exception as e:
            print(f"[Portfolio Error] Repo '{repo_name}' 분석 실패: {e}")
            continue

    # 전체 프로필 생성
    print("[Portfolio] 프로필 생성 중...")
    profile = build_user_profile(github_username, analysis_all)
    print("[Portfolio] 프로필 생성 완료")

    # 전체 기술 스킬 분석
    print("[Portfolio] 기술 스킬 분석 중...")
    skills = build_user_skill(normalized_all, analysis_all, bundles_all)
    print(
        f"[Portfolio] 기술 스킬 {len(skills.skills) if hasattr(skills, 'skills') else len(skills)}개 생성 완료"
    )

    # LLM 기반 Top3 레포 선택
    from app.services.portfolio.project_selector_service import pick_top3_repos

    selected_names = pick_top3_repos(projects)

    # 전체 projects 중 LLM이 선택한 이름만 필터링
    selected_projects = [p for p in projects if p.title in selected_names]

    # 최종 Portfolio 생성
    final_portfolio = PortfolioSchema(
        profile=profile, skills=skills, projects=selected_projects
    )

    os.makedirs("log", exist_ok=True)
    with open(f"log/portfolio_{github_username}.json", "w", encoding="utf-8") as f:
        json.dump(final_portfolio.model_dump(), f, ensure_ascii=False, indent=2)

    # Markdown 변환
    md_text = portfolio_to_markdown(final_portfolio.model_dump())

    # GitHub 업로드
    try:
        print("[Portfolio] GitHub 업로드 준비중...")
        owner = ensure_repo_exists(github_token, "coditor")

        upload_url = upload_portfolio_to_github(
            owner=owner,
            repo="coditor",
            token=github_token,
            path=f"{owner}_portfolio.md",
            markdown_text=md_text,
            commit_message=f"Update portfolio for {owner}",
        )

        print(f"[Portfolio] Markdown GitHub 업로드 완료: {upload_url}")

    except Exception as e:
        print(f"[Portfolio Error] Markdown 업로드 실패: {e}")

    print(f"[Background] 포트폴리오 생성 완료: {userUuid}")
