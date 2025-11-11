from pydantic import BaseModel


class TagRequest(BaseModel):
    tag: str


class TagResponse(BaseModel):
    tag: str
    description: str
