import json
from datetime import datetime
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
from app.config.settings import GMS_API_KEY, GPT_URL, KPT_MODEL
from app.db.redis_client import redis_clients
from app.schemas.kpt_schema import KPTSchema
from app.services.til.til_commit_fetcher import fetch_today_commits

llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=KPT_MODEL,
).with_structured_output(KPTSchema)

prompt = PromptTemplate(
    template="""
당일은 {date}이다.
당일 전체 대화 로그와 KPT 후보, 그리고 오늘 발생한 GitHub 커밋 기록을 기반으로 깊이 있는 KPT 회고를 작성하라.

규칙:
- keep/problem/try는 단순 bullet이 아니라, 실제 개발 활동을 반영하여 작성한다.
- date는 반드시 "YYYY-MM-DD" 형식 문자열로 넣어라.
- 오늘 작업한 코드 변경 사항, 파일 수정 내역, 커밋 메시지를 적극적으로 반영한다.
- 사용자 관점에서 “오늘 실제로 무엇을 만들었고 어떤 문제를 해결했는지” 드러나도록 서술한다.

대화 로그:
{chatlog}

KPT 후보:
{candidates}

오늘 커밋 기록:
{commits}
""",
    input_variables=["date", "chatlog", "candidates", "commits"],
)

chain = prompt | llm


async def generate_kpt(user_uuid: str, github_token: str, owner: str, repo: str):
    today = datetime.now().strftime("%Y-%m-%d")

    chat_key = f"chatlog:{user_uuid}:{today}"
    cand_key = f"kpt:candidates:{user_uuid}:{today}"

    redis = redis_clients.get_db1()

    chat_raw = redis.get(chat_key)
    cand_raw = redis.get(cand_key)

    chatlog = json.loads(chat_raw or "[]")
    candidates = json.loads(cand_raw or '{"keep":[],"problem":[],"try":[]}')

    commits = await fetch_today_commits(github_token, owner, repo)

    print("=== generate_kpt 입력 확인 ===")
    print("chatlog:", chatlog)
    print("candidates:", candidates)
    print("commits:", commits)

    try:
        result = chain.invoke(
            {
                "date": today,
                "chatlog": chatlog,
                "candidates": candidates,
                "commits": commits,
            }
        )
        print("=== generate_kpt 출력 ===")
        print(result)
    except Exception as e:
        print("generate_kpt에서 LLM 오류 발생:", e)
        raise

    return result
