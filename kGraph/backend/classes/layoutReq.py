from pydantic import BaseModel

class LayoutRequest(BaseModel):
    graph_data: dict
    repo: str
    mode: str  # "layered", "cluster", or "complexity"