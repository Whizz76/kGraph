from pydantic import BaseModel

class LoginUser(BaseModel):
    token: str
    