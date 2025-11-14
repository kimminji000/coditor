# services/user_analysis_service.py

import httpx
import asyncio
import aio_pika
import uuid # 작업 ID용
from ..config.settings import GITHUB_API, HEADERS
from fastapi import HTTPException
from . import mq_service
from ..db.session import SessionLocal
from ..models.user import User


# --- (신규) LLM 서비스 임포트 ---
from . import user_analysis_llm_service


def get_user_by_uuid(user_uuid_str: str) -> str:
    """
    UUID 문자열로 DB에서 사용자를 조회하여 nickname(GitHub username)을 반환합니다.
    """
    db = SessionLocal()
    try:
        # UUID 문자열을 bytes로 변환
        import uuid as uuid_lib
        user_uuid_bytes = uuid_lib.UUID(user_uuid_str).bytes

        # DB에서 UUID로 사용자 조회
        user = db.query(User).filter(User.uuid == user_uuid_bytes).first()

        if not user:
            raise HTTPException(status_code=404, detail=f"User with UUID '{user_uuid_str}' not found in database.")

        if not user.nickname:
            raise HTTPException(status_code=400, detail=f"User '{user_uuid_str}' has no GitHub username (nickname).")

        return user.nickname

    except ValueError:
        raise HTTPException(status_code=400, detail=f"Invalid UUID format: '{user_uuid_str}'")
    finally:
        db.close()
async def fetch_contribution_commit_list(client: httpx.AsyncClient, username: str):
    """
    GitHub GraphQL API로 6개월간의 커밋 목록(SHA)을 가져옵니다.
    """
    print(f"[{username}] GraphQL로 커밋 목록 수집 시작...")

    commit_list = []

    try:
        from datetime import datetime, timedelta, timezone

        # 6개월 전부터 현재까지
        to_date = datetime.now(timezone.utc)
        from_date = to_date - timedelta(days=180)

        from_iso = from_date.strftime('%Y-%m-%dT%H:%M:%SZ')
        to_iso = to_date.strftime('%Y-%m-%dT%H:%M:%SZ')

        # GraphQL 쿼리
        query = """
        query($username: String!, $from: DateTime!, $to: DateTime!) {
          user(login: $username) {
            contributionsCollection(from: $from, to: $to) {
              commitContributionsByRepository {
                repository {
                  nameWithOwner
                }
                contributions(first: 100) {
                  nodes {
                    commitCount
                    occurredAt
                  }
                  pageInfo {
                    hasNextPage
                  }
                }
              }
            }
          }
        }
        """

        variables = {
            "username": username,
            "from": from_iso,
            "to": to_iso
        }

        # GraphQL API 호출
        graphql_url = "https://api.github.com/graphql"
        response = await client.post(
            graphql_url,
            json={"query": query, "variables": variables},
            headers=HEADERS
        )

        if response.status_code != 200:
            print(f"[{username}] GraphQL API 오류: {response.status_code}")
            print(f"Response: {response.text}")
            return []

        data = response.json()

        if "errors" in data:
            print(f"[{username}] GraphQL 쿼리 오류: {data['errors']}")
            return []

        # 데이터 파싱
        user_data = data.get("data", {}).get("user")
        if not user_data:
            print(f"[{username}] 사용자 데이터를 찾을 수 없습니다.")
            return []

        contributions_collection = user_data.get("contributionsCollection", {})
        commit_contributions = contributions_collection.get("commitContributionsByRepository", [])

        print(f"[{username}] {len(commit_contributions)}개 저장소에서 기여 발견")

        # 각 저장소별로 커밋 수집
        total_commits_collected = 0
        for repo_contribution in commit_contributions:
            repo_name = repo_contribution.get("repository", {}).get("nameWithOwner")
            if not repo_name:
                continue

            # 해당 저장소의 최근 커밋 목록 가져오기 (REST API 사용)
            # GraphQL로는 커밋 SHA를 직접 가져올 수 없으므로,
            # 각 저장소의 커밋 목록을 REST API로 조회
            try:
                commits_url = f"{GITHUB_API}/repos/{repo_name}/commits?author={username}&per_page=100"
                commits_response = await client.get(commits_url, headers=HEADERS)

                if commits_response.status_code == 200:
                    commits_data = commits_response.json()
                    for commit in commits_data:
                        sha = commit.get("sha")
                        if sha:
                            commit_list.append((repo_name, sha))
                            total_commits_collected += 1

                    print(f"[{username}] {repo_name}: {len(commits_data)}개 커밋 수집")

                # API Rate Limit 고려하여 짧은 대기
                await asyncio.sleep(0.1)

            except Exception as e:
                print(f"[{username}] {repo_name} 커밋 수집 실패: {e}")
                continue

        print(f"[{username}] GraphQL + REST API: 총 {len(commit_list)}개 커밋 발견")

        # 최대 500개로 제한 (API 호출 부담 감소)
        if len(commit_list) > 500:
            commit_list = commit_list[:500]
            print(f"[{username}] 커밋 목록을 500개로 제한")

        return commit_list

    except Exception as e:
        print(f"--- ⚠️ 커밋 목록 수집 실패 ---: {e}")
        import traceback
        traceback.print_exc()
        return []


# --- 메인 함수 (UUID 기반으로 수정) ---
async def start_user_analysis_job(client: httpx.AsyncClient, channel: aio_pika.Channel, user_uuid_str: str):
    """
    UUID를 받아 DB에서 GitHub username을 조회한 후, 분석 작업을 시작합니다.
    빠른 분석(v1.5) + 느린 작업 목록(v2)을 수집하여 MQ에 발행합니다.
    """

    # 0. DB에서 UUID로 사용자 조회
    username = get_user_by_uuid(user_uuid_str)
    print(f"[UUID: {user_uuid_str}] GitHub username: {username}")

    # 1, 2 단계 (v1.5): 빠른 데이터 (동시)
    print(f"[{username}] Phase 1 (광범위) & Phase 2 (레포 목록) 수집 시작...")
    phase1_task = fetch_phase1_data(client, username)
    phase2_task = fetch_phase2_repo_list(client, username)

    # (신규) v2: GraphQL로 커밋 목록(M) 확보 (동시)
    phase_v2_task = fetch_contribution_commit_list(client, username)

    phase1_data, repo_list_r, commit_list_m = await asyncio.gather(
        phase1_task,
        phase2_task,
        phase_v2_task
    )

    # 3 단계 (v1.5): R개 저장소 순회 (순차)
    phase3_data = {}
    if repo_list_r:
        phase3_data = await fetch_phase3_repo_details(client, repo_list_r)
    else:
        print(f"[{username}] 분석할 레포가 없어 Phase 3 스킵.")

    # --- 4단계: MQ 작업 발행 ---
    job_id = str(uuid.uuid4())

    job_data = {
        "job_id": job_id,
        "user_uuid": user_uuid_str,  # UUID 문자열 전달
        "username": username,         # GitHub username 전달
        "phase1_data": phase1_data,
        "phase3_data": phase3_data,
        "v2_commit_list_m": commit_list_m
    }

    await mq_service.publish_analysis_job(channel, job_data)

    return job_id


async def fetch_phase1_data(client: httpx.AsyncClient, username: str):
    print(f"[Phase 1] 광범위 데이터 수집 시작: {username}")
    
    # 1. 유저 정보 (Level)
    user_url = f"{GITHUB_API}/users/{username}"
    # 2. 총 커밋 수 (Level)
    commits_url = f"{GITHUB_API}/search/commits?q=author:{username}"
    # 3. PR 승인율 계산용 (Quality)
    pr_author_url = f"{GITHUB_API}/search/issues?q=author:{username}+type:pr&per_page=100" # 100개로 늘림
    # 4. 외부 repo 기여 (Collab)
    external_pr_url = f"{GITHUB_API}/search/issues?q=author:{username}+type:pr+-user:{username}"
    # 5. 리뷰 참여 (Collab)
    pr_comments_url = f"{GITHUB_API}/search/issues?q=commenter:{username}+type:pr"
    # 6. 이슈/토론 참여 (Collab)
    issue_comments_url = f"{GITHUB_API}/search/issues?q=commenter:{username}+type:issue"
    # 7. 활동성 (Activity)
    events_url = f"{GITHUB_API}/users/{username}/events?per_page=100" # 100개로 늘림

    # asyncio.gather로 1단계 API 7개를 '동시에' 호출
    tasks = [
        client.get(user_url, headers=HEADERS),           # 0. user_response
        client.get(commits_url, headers=HEADERS),        # 1. commits_response
        client.get(pr_author_url, headers=HEADERS),      # 2. pr_author_response
        client.get(external_pr_url, headers=HEADERS),    # 3. external_pr_response
        client.get(pr_comments_url, headers=HEADERS),    # 4. pr_comments_response
        client.get(issue_comments_url, headers=HEADERS), # 5. issue_comments_response
        client.get(events_url, headers=HEADERS)          # 6. events_response
    ]
    
    responses = await asyncio.gather(*tasks, return_exceptions=True)

    # --- 1차 파싱 및 오류 처리 ---
    
    user_response = responses[0]
    if isinstance(user_response, Exception):
        raise HTTPException(status_code=500, detail=f"User data fetch failed: {user_response}")
    if user_response.status_code == 404:
        raise HTTPException(status_code=404, detail=f"GitHub user '{username}' not found.")
    
    for i, res in enumerate(responses):
        if isinstance(res, httpx.Response) and res.status_code == 403:
            print(f"Error 403 (Rate Limit) on API call {i}. Details: {res.text}")
            raise HTTPException(status_code=403, detail="GitHub API rate limit exceeded.")
        elif isinstance(res, Exception):
            print(f"Warning: API call {i} failed: {res}")
            responses[i] = None
    
    # --- 데이터 가공 ---
    
    def get_json_safe(response):
        """httpx.Response가 정상이면 json(), 아니면 {} 또는 [] 반환"""
        if isinstance(response, httpx.Response) and response.status_code == 200:
            try:
                data = response.json()
                # events나 PR 목록은 리스트, 나머지는 딕셔너리
                if isinstance(data, list):
                    return data
                if isinstance(data, dict):
                    return data
                return {} # 그 외
            except Exception:
                # API 응답은 200이지만 JSON이 아닌 경우 (거의 없음)
                return {}
        # 리스트를 반환해야 할 API가 실패한 경우 빈 리스트 반환
        if response in [responses[2], responses[6]]:
            return []
        return {} # 딕셔너리를 반환해야 할 API가 실패한 경우

    user_data = get_json_safe(responses[0])
    commits_data = get_json_safe(responses[1])
    pr_author_data = get_json_safe(responses[2]) # 리스트
    external_pr_data = get_json_safe(responses[3])
    pr_comments_data = get_json_safe(responses[4])
    issue_comments_data = get_json_safe(responses[5])
    events_data = get_json_safe(responses[6]) # 리스트

    # --- (중요!) 1차 가공 로직 (리스트 -> 요약본) ---
    
    # 1. PR 승인율 계산
    authored_prs_list = pr_author_data.get("items", []) if isinstance(pr_author_data, dict) else pr_author_data
    total_prs = len(authored_prs_list)
    merged_prs = 0
    if total_prs > 0:
        for pr in authored_prs_list:
            if pr.get('merged_at'):
                merged_prs += 1
    pr_approval_rate = (merged_prs / total_prs) * 100 if total_prs > 0 else 0

    # 2. 활동성(Activity) 계산
    events_list = events_data
    total_events_raw = len(events_list)
    recent_push_pr_count_90d = 0
    weekly_pattern_90d = {0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0} # (월~일)
    
    if total_events_raw > 0:
        try:
            # GitHub API는 UTC 기준
            ninety_days_ago = datetime.utcnow() - timedelta(days=90)
            
            for event in events_list:
                event_type = event.get('type')
                created_at_str = event.get('created_at')
                if not created_at_str: continue

                # 'Z'를 제거하고 datetime 객체로 파싱
                created_at = datetime.strptime(created_at_str, '%Y-%m-%dT%H:%M:%SZ')

                # 90일 이내 이벤트만 카운트
                if created_at > ninety_days_ago:
                    if event_type in ['PushEvent', 'PullRequestEvent']:
                        recent_push_pr_count_90d += 1
                    
                    day_of_week = created_at.weekday() # 0:월, 6:일
                    weekly_pattern_90d[day_of_week] += 1
        except Exception as e:
            print(f"Warning: events_data 파싱 중 오류: {e}")

    # --- 최종 반환 (거대한 리스트 대신 '요약본' 반환) ---
    phase1_results = {
        "user_data": {
            "created_at": user_data.get("created_at"),
            "followers": user_data.get("followers", 0)
        },
        "total_commits": commits_data.get("total_count", 0),
        "pr_approval_stats": {
            "total_prs_found": total_prs,
            "merged_prs": merged_prs,
            "approval_rate_percent": round(pr_approval_rate, 2)
        },
        "external_prs_count": external_pr_data.get("total_count", 0),
        "pr_comments_count": pr_comments_data.get("total_count", 0),
        "issue_comments_count": issue_comments_data.get("total_count", 0),
        "activity_stats_90d": {
            "total_events_fetched": total_events_raw, # (최대 100개)
            "recent_push_pr_count_90d": recent_push_pr_count_90d,
            "weekly_pattern_90d": weekly_pattern_90d
        }
    }
    
    print(f"[Phase 1] 완료 (요약본 생성)")
    return phase1_results

# --- 2단계: 분석 대상 저장소 (R) 확정 ---
async def fetch_phase2_repo_list(client: httpx.AsyncClient, username: str):
    print(f"[Phase 2] 분석 대상(R) 저장소 목록 확정 시작")
    repo_set = set()

    # --- 1. 소유 레포 (Owner Repos) 수집 (Link 헤더 페이지네이션) ---
    print(f"[Phase 2a] 소유 레포 수집 중...")
    try:
        current_url = f"{GITHUB_API}/users/{username}/repos?type=owner&per_page=100"
        
        while current_url:
            response = await client.get(current_url, headers=HEADERS)
            if response.status_code == 404:
                raise HTTPException(status_code=404, detail=f"User '{username}' not found during repo fetch.")
            response.raise_for_status() # 4xx, 5xx 오류 발생 시 예외
            
            for repo in response.json():
                if 'full_name' in repo:
                    repo_set.add(repo['full_name'])
            
            # 다음 페이지 URL 파싱
            current_url = None # 기본값
            if 'Link' in response.headers:
                links = response.headers['Link'].split(', ')
                for link in links:
                    if 'rel="next"' in link:
                        current_url = link.split(';')[0].strip('<>')
                        break
                        
    except Exception as e:
        print(f"Error fetching owned repos: {e}")
        # 소유 레포 수집에 실패해도 PR 레포는 수집하도록 계속 진행

    # --- 2. PR 보낸 레포 (PR Repos) 수집 (page 파라미터 페이지네이션) ---
    print(f"[Phase 2b] PR 전송 레포 수집 중...")
    try:
        page = 1
        while True: # 수동으로 break
            # Search API는 최대 1000개 결과 제한이 있음
            pr_repos_url = f"{GITHUB_API}/search/issues?q=author:{username}+type:pr+is:public&per_page=100&page={page}"
            
            response = await client.get(pr_repos_url, headers=HEADERS)
            response.raise_for_status()
            
            data = response.json()
            items = data.get('items', [])
            
            if not items:
                break # 아이템이 더 이상 없으면 루프 종료
            
            for issue in items:
                if 'repository_url' in issue:
                    # 'repository_url' (예: "https://api.github.com/repos/owner/repo")에서
                    # 'full_name' (예: "owner/repo")을 파싱
                    full_name = issue['repository_url'].replace(f"{GITHUB_API}/repos/", "")
                    repo_set.add(full_name)
            
            # 1000개 제한 도달 시 (100개 * 10페이지) 또는 마지막 페이지 도달 시
            if len(items) < 100 or page >= 10:
                break
                
            page += 1
            
    except Exception as e:
        print(f"Error fetching PR repos: {e}")
        # PR 레포 수집에 실패해도 소유 레포는 반환하도록 계속 진행

    print(f"[Phase 2] 완료. 총 {len(repo_set)}개 저장소 확정.")
    if not repo_set:
        print(f"Warning: {username} 님에 대해 분석할 저장소가 없습니다.")

    return list(repo_set)

# --- 3단계: R개 저장소 순회 분석 ---

# --- 3단계: R개 저장소 순회 분석 ---
async def fetch_phase3_repo_details(client: httpx.AsyncClient, repo_list: list):
    print(f"[Phase 3] {len(repo_list)}개 저장소 상세 분석 시작...")
    
    if not repo_list:
        print("[Phase 3] 분석할 저장소가 없습니다.")
        return {
            "languages_summary": {},
            "readme_score": 0,
            "team_project_ratio": 0
        }
    
    tasks = []
    
    # R개의 레포에 대해 3종류 API (languages, readme, contributors) 호출 준비
    for repo_full_name in repo_list:
        tasks.append(client.get(f"{GITHUB_API}/repos/{repo_full_name}/languages", headers=HEADERS))
        tasks.append(client.get(f"{GITHUB_API}/repos/{repo_full_name}/readme", headers=HEADERS))
        tasks.append(client.get(f"{GITHUB_API}/repos/{repo_full_name}/contributors", headers=HEADERS))

    print(f"[Phase 3] 총 {len(tasks)}개 API 동시 호출...")
    # (R * 3) 개의 API를 '동시에' 호출
    responses = await asyncio.gather(*tasks, return_exceptions=True)
    
    print(f"[Phase 3] API 호출 완료. 결과 집계 시작...")
 
    # --- 집계용 변수 초기화 ---
    total_languages = {}     # Technical Score용
    readme_found_count = 0   # Quality Score (문서화)용
    team_project_count = 0   # Collab Score (팀 비중)용
    total_repos_processed = len(repo_list)

    # --- 3개씩 묶어서 결과 파싱 ---
    for i in range(0, len(responses), 3):
        lang_res = responses[i]
        readme_res = responses[i+1]
        contrib_res = responses[i+2]

        # 1. 언어 (Languages) 집계
        if isinstance(lang_res, httpx.Response) and lang_res.status_code == 200:
            try:
                lang_data = lang_res.json()
                for lang, bytes_count in lang_data.items():
                    total_languages[lang] = total_languages.get(lang, 0) + bytes_count
            except Exception as e:
                print(f"Warning: Language JSON 파싱 실패 (레포: {repo_list[i//3]}): {e}")
        elif isinstance(lang_res, Exception):
            print(f"Warning: Language API 호출 실패 (레포: {repo_list[i//3]}): {lang_res}")

        # 2. README (문서화) 집계
        # 404는 'README가 없음'을 의미하는 정상 응답이므로 오류로 처리하지 않음
        if isinstance(readme_res, httpx.Response) and readme_res.status_code == 200:
            try:
                readme_data = readme_res.json()
                if readme_data.get('size', 0) > 300: # 300 바이트 이하는 내용 없는 것으로 간주 (조정 가능)
                    readme_found_count += 1
            except Exception as e:
                print(f"Warning: Readme JSON 파싱 실패 (레포: {repo_list[i//3]}): {e}")
        elif isinstance(readme_res, Exception):
             print(f"Warning: Readme API 호출 실패 (레포: {repo_list[i//3]}): {readme_res}")

        # 3. 기여자 (Contributors) 집계 (팀 프로젝트 비율)
        if isinstance(contrib_res, httpx.Response) and contrib_res.status_code == 200:
            try:
                contrib_data = contrib_res.json()
                # 기여자가 2명 이상이면 팀 프로젝트로 간주
                if isinstance(contrib_data, list) and len(contrib_data) >= 2:
                    team_project_count += 1
            except Exception as e:
                print(f"Warning: Contributors JSON 파싱 실패 (레포: {repo_list[i//3]}): {e}")
        elif isinstance(contrib_res, Exception):
            print(f"Warning: Contributors API 호출 실패 (레포: {repo_list[i//3]}): {contrib_res}")
    
    # --- 최종 점수 계산 ---
    
    # 문서화 점수 (0-100)
    # (README가 발견된 레포 / 전체 레포) * 100
    readme_score = (readme_found_count / total_repos_processed) * 100 if total_repos_processed > 0 else 0
    
    # 팀 프로젝트 비율 (0-100)
    # (팀 프로젝트 레포 / 전체 레포) * 100
    team_project_ratio = (team_project_count / total_repos_processed) * 100 if total_repos_processed > 0 else 0

    print(f"[Phase 3] 완료")
    
    return {
        "languages_summary": total_languages,  # 예: {"Java": 500000, "Python": 10000}
        "readme_score": round(readme_score, 2), # 예: 75.0 (75%)
        "team_project_ratio": round(team_project_ratio, 2) # 예: 40.0 (40%)
    }