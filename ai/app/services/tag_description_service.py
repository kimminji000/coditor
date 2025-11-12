from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from app.config.settings import GPT_URL, GMS_API_KEY, TAG_MODEL


llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=TAG_MODEL,
)


def generate_tag_description(tag: str) -> str:
    """
    태그 설명 생성
    """
    prompt = PromptTemplate.from_template(
        """
    태스크: '{tag}'에 대한 간결한 설명 생성

    요구사항:
    1. 길이 제한: 띄어쓰기 포함하여 정확히 15자 이하
    2. 형식: 명사 또는 명사구로 종결
    3. 제약: '{tag}'라는 단어 자체는 사용 금지
    4. 개발 기술, IT 관련 용어 및 도구 내에서 가장 적절한 의미로 해석

    출력 형식:
    오직 설명만 출력 (부가 정보, 검증 문장 출력 금지)
    """
    )

    parser = StrOutputParser()
    chain = prompt | llm | parser

    try:
        result = chain.invoke({"tag": tag}).strip()
        return result
    except Exception as e:
        print(f"[태그 설명 생성 오류] {e}")
        raise
