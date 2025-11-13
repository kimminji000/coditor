from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables.history import RunnableWithMessageHistory
from langchain_community.chat_message_histories import RedisChatMessageHistory
from fastapi import HTTPException
from app.schemas.chat_schema import ChatResponse
from app.config.settings import GPT_URL, GMS_API_KEY, CHAT_MODEL, REDIS_URL

# 1. LLM 설정
llm = ChatOpenAI(
    base_url=f"{GPT_URL}/",
    api_key=GMS_API_KEY,
    model=CHAT_MODEL,
    temperature=0.7
)

# 2. 프롬프트 설정 (유저 정보 + 대화 내역 + 질문)
prompt = ChatPromptTemplate.from_messages([
  (
    "system",
    "당신은 사용자의 상황을 잘 이해하는 AI 멘토입니다.\n"
    "아래 제공된 [사용자 정보]를 바탕으로 친절하게 답변해주세요.\n\n"
    "[사용자 정보]\n{user_info}"
  ),
  MessagesPlaceholder(variable_name="history"), # Redis에서 가져온 대화 내역이 들어감
  ("human", "{content}"),
])

# 3. 체인 생성
chain = prompt | llm

def get_redis_history(session_id: str):
  """
  세션 ID에 해당하는 Redis 대화 기록 반환
  """
  return RedisChatMessageHistory(
      session_id=session_id,
      url=REDIS_URL,
      ttl=3600 * 24 * 7  # 3일 보관 (필요시 조정)
  )

# 4. 기억력을 가진 Runnable 생성
with_message_history = RunnableWithMessageHistory(
    chain,
    get_redis_history,
    input_messages_key="content",
    history_messages_key="history",
)

def generate_chat_response(user_message: str, session_id: str, user_info: str = None) -> ChatResponse:
  """
  Redis 컨텍스트 기반 채팅
  """
  try:
    # 유저 정보가 없으면 기본값 처리
    if not user_info:
      user_info = "제공된 사용자 정보가 없습니다."

    # 체인 실행 (session_id를 config로 전달)
    response = with_message_history.invoke(
        {"content": user_message, "user_info": user_info},
        config={"configurable": {"session_id": session_id}}
    )

    return ChatResponse(response=response.content)

  except Exception as e:
    print(f"[Chat Error] {e}")
    raise HTTPException(status_code=500, detail=f"AI 응답 생성 실패: {e}")
