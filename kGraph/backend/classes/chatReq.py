from pydantic import BaseModel

class ChatRequest(BaseModel):
    message: str
    graph_data: dict
    history: list