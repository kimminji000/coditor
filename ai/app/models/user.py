from sqlalchemy import Column, String, Text, DateTime, BINARY
from sqlalchemy.orm import relationship
from app.db.session import Base


class User(Base):
    """
    Users 테이블 모델
    """
    __tablename__ = "users"

    uuid = Column(BINARY(16), primary_key=True, index=True, comment="User UUID")

    nickname = Column(String(50), nullable=False, index=True, comment="User nickname (GitHub username)")
    name = Column(String(50), nullable=True, comment="User name")
    git_analysis = Column(Text, nullable=True, comment="LLM 분석 결과 JSON")
    created_at = Column(DateTime, nullable=False)
    updated_at = Column(DateTime, nullable=False)

    chat_sessions = relationship(
        "ChatSession",
        back_populates="user",
        cascade="all, delete-orphan"
    )

    def __repr__(self):
        return f"<User(uuid={self.uuid.hex() if self.uuid else None}, nickname='{self.nickname}')>"