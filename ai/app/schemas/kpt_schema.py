from pydantic import BaseModel, Field
from typing import List


class KPTSchema(BaseModel):
    date: str = Field(default="", description="YYYY-MM-DD 형식의 회고 날짜")
    keep: List[str] = Field(default_factory=list, description="잘한 점, 계속 유지할 것")
    problem: List[str] = Field(default_factory=list, description="아쉬운 점, 개선할 점")
    try_: List[str] = Field(
        default_factory=list, description="새롭게 시도할 것, 개선 방법"
    )

    class Config:
        fields = {"try_": "try"}
