from pydantic import BaseModel
from typing import List


class TSLSchema(BaseModel):
    date: str
    overview: List[str]
    error_details: List[str]
    analysis: List[str]
    solution: List[str]
    lessons: List[str]
