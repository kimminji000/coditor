from sqlalchemy import Column, Integer, String, Text, JSON, DateTime, func, ForeignKey, BINARY, Enum
from sqlalchemy.orm import relationship
from app.db.session import Base
from app.models.user import User


class ChatSession(Base):
  """
  채팅방(세션) 테이블
  """
  __tablename__ = "chat_sessions"

  uuid = Column(BINARY(16), primary_key=True)

  user_uuid = Column(BINARY(16), ForeignKey("users.uuid"), nullable=False, index=True)

  title = Column(String(100), nullable=True)
  created_at = Column(DateTime, server_default=func.now())
  updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

  user = relationship("User", back_populates="chat_sessions")
  messages = relationship(
      "ChatMessage",
      back_populates="session",
      cascade="all, delete-orphan",
      order_by="ChatMessage.created_at"
  )


class ChatMessage(Base):
  """
  개별 채팅 메시지 테이블
  """
  __tablename__ = "chat_messages"

  uuid = Column(BINARY(16), primary_key=True)

  session_uuid = Column(BINARY(16), ForeignKey("chat_sessions.uuid"), nullable=False, index=True)

  role = Column(Enum('user', 'ai', native_enum=False), nullable=False)
  content = Column(Text, nullable=False)
  metadata_json = Column(JSON, nullable=True)
  created_at = Column(DateTime, nullable=False, server_default=func.now())

  session = relationship("ChatSession", back_populates="messages")
