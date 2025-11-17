from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
from app.schemas.kpt_schema import KPTSchema
from app.services.til.til_collector import add_kpt_candidate
from app.config.settings import GPT_URL, GMS_API_KEY, KPT_MODEL

llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=KPT_MODEL,
    temperature=0,
)

structured_llm = llm.with_structured_output(KPTSchema)

prompt = PromptTemplate(
    template="""
다음은 한 턴의 대화다.
이 대화에서 TIL에 기록할 만한 핵심 문장을 Keep / Problem / Try 로 분류하라.

규칙:
- 각 항목에는 "핵심 1문장 요약"만 넣는다.
- 쓸 내용이 없으면 빈 배열로 둔다.

[사용자 질문]
{question}

[AI 답변]
{answer}
""",
    input_variables=["question", "answer"],
)

chain = prompt | structured_llm


def classify_and_save_kpt(user_uuid: str, question: str, answer: str):
    """
    LLM으로 KPT 후보 추출
    """
    result: KPTSchema = chain.invoke({"question": question, "answer": answer})

    for msg in result.keep:
        add_kpt_candidate(user_uuid, "keep", msg)

    for msg in result.problem:
        add_kpt_candidate(user_uuid, "problem", msg)

    for msg in result.try_:
        add_kpt_candidate(user_uuid, "try", msg)
