import json
from datetime import datetime
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
from app.config.settings import GMS_API_KEY, GPT_URL, KPT_MODEL
from app.db.redis_client import redis_client
from app.schemas.kpt_schema import KPTSchema

llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=KPT_MODEL,
).with_structured_output(KPTSchema)

prompt = PromptTemplate(
    template="""
당일은 {date}이다.
당일 전체 대화 로그와 KPT 후보를 기반으로 깊이 있는 KPT 회고를 작성하라.

- date는 반드시 "YYYY-MM-DD" 형식 문자열로 넣어라.
- keep/problem/try에는 깊이 있게 구체적으로 작성한다.

대화 로그:
{chatlog}

KPT 후보:
{candidates}
""",
    input_variables=["date", "chatlog", "candidates"],
)

chain = prompt | llm


def generate_kpt(user_uuid: str):
    today = datetime.now().strftime("%Y-%m-%d")

    chat_key = f"chatlog:{user_uuid}:{today}"
    cand_key = f"kpt:candidates:{user_uuid}:{today}"

    chat_raw = redis_client.get(chat_key)
    cand_raw = redis_client.get(cand_key)

    chatlog = json.loads(chat_raw or "[]")
    candidates = json.loads(cand_raw or '{"keep":[],"problem":[],"try":[]}')

    result: KPTSchema = chain.invoke(
        {"date": today, "chatlog": chatlog, "candidates": candidates}
    )

    return result
