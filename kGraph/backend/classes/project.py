from pydantic import BaseModel
from typing import Optional


class ProjectData(BaseModel):
    project_title:str
    github_repo_url:str
    repo_branch: str
    pat: str = ""
        

