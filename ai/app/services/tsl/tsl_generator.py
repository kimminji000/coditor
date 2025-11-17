from datetime import datetime
import json
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
from app.config.settings import GPT_URL, GMS_API_KEY, KPT_MODEL
from app.db.redis_client import redis_clients
from app.schemas.tsl_schema import TSLSchema
from app.services.til.til_commit_fetcher import fetch_today_commits

llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=KPT_MODEL,
).with_structured_output(TSLSchema)


prompt = PromptTemplate(
    template="""
당일은 {date}이다.
당신은 개발 문제 해결 전문가입니다.
아래는 오늘 사용자가 겪은 문제 해결 관련 로그입니다.
트러블슈팅 문서를 다음 구조로 작성하세요:


대화 로그:
{chatlog}

오늘 커밋 기록:
{commits}

1. 문제 개요
2. 오류 코드 및 오류 메시지
3. 원인 분석
4. 해결책
5. 교훈 및 주의 사항
""",
    input_variables=["date", "chatlog", "commits"],
)

chain = prompt | llm


async def generate_tsl(user_uuid: str, github_token: str, owner: str, repo: str):
    today = datetime.now().strftime("%Y-%m-%d")

    chat_key = f"trouble:{user_uuid}:{today}"

    redis = redis_clients.get_db1()

    chat_raw = redis.get(chat_key)
    chatlog_list = json.loads(chat_raw or "[]")

    chatlog_text = (
        "\n".join(f"[{item.get('time')}] {item.get('msg')}" for item in chatlog_list)
        if chatlog_list
        else "오늘 발생한 문제 관련 대화가 없습니다."
    )

    commits = await fetch_today_commits(github_token, owner, repo)
    commits_text = "\n".join(commits) if commits else "오늘 커밋 없음"

    try:
        result = chain.invoke(
            {
                "date": today,
                "chatlog": chatlog_text,
                "commits": commits_text,
            }
        )
        print("=== generate_tsl 출력 ===")
        print(result)
    except Exception as e:
        print("generate_tsl에서 LLM 오류 발생:", e)
        raise

    return result
