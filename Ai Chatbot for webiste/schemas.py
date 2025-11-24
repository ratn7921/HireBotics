from pydantic import BaseModel

class AgentRequest(BaseModel):
    provider: str
    model_id: str
    query: str
    allow_search: bool
    system_prompt: str
