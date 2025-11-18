from sqlalchemy import Column, String, Text
from app.db.session import Base


class Portfolio(Base):
    __tablename__ = "user_portfolios"

    user_uuid = Column(String(64), primary_key=True, index=True)
    portfolio_json = Column(Text, nullable=False)
