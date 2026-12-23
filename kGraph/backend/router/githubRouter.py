from fastapi import APIRouter,status,HTTPException,Depends
from classes.project import ProjectData
import re
import httpx
from dependency.gitClient import get_git_client
from searchTree.createAST import is_supported_file, parse_code_file
import zipfile
import io
import os

router = APIRouter(
    prefix = "/git/requests",
    tags = ["Git Requests"]
)

GITHUB_HEADERS = {
    "User-Agent": "Knowlege_Graph_App/1.0",
    "Accept": "application/vnd.github+json"
}

@router.get("/")
async def get_status():
    return {"message":"Git requests router is running"}

@router.post("/add-project", status_code = status.HTTP_201_CREATED)
async def add_git_project(request: ProjectData, 
                          client:httpx.AsyncClient = Depends(get_git_client)):
    project_title = request.project_title.strip().capitalize()
    github_repo_url = request.github_repo_url.strip()
    repo_branch = request.repo_branch.strip()

    if not github_repo_url or not repo_branch:
        raise HTTPException(
            status_code = status.HTTP_400_BAD_REQUEST,
            detail = "Enter a valid Github url and branch"
        )
    match = re.search(r"github\.com/([^/]+)/([^/.]+)", github_repo_url)
    if not match:
        raise HTTPException(
            status_code = status.HTTP_400_BAD_REQUEST,
            detail = "Invalid Git Url"
        )
    owner, repo = match.group(1), match.group(2)
    codeload_url = f"https://codeload.github.com/{owner}/{repo}/zip/refs/heads/{repo_branch}"
    try:
        response = await client.get(codeload_url,headers=GITHUB_HEADERS,timeout=30.0)
        if (response.status_code == status.HTTP_404_NOT_FOUND):
            raise HTTPException(
                status_code = status.HTTP_404_NOT_FOUND,
                detail = f"The repository {owner} {repo} is not found"
            )
        elif (response.status_code != status.HTTP_200_OK):
            raise HTTPException(
                status_code = status.HTTP_422_UNPROCESSABLE_CONTENT,
                detail = f"Unable to fetch the repository : {response.status_code}"
            )
        code_graph = {}
        with zipfile.ZipFile(io.BytesIO(response.content)) as zip_ref:
            for file_path in zip_ref.namelist():
                if file_path.endswith("/") or not is_supported_file(file_path):
                    continue

                with zip_ref.open(file_path) as file_handle:
                    try:
                        source_code = file_handle.read().decode('utf-8','ignore')
                        file_analysis = parse_code_file(file_path,source_code)

                        if file_analysis:
                            display_name = file_path.split('/', 1)[-1] if '/' in file_path else file_path
                            code_graph[display_name] = file_analysis

                    except Exception:
                        continue
        return {
            "repo": f"{owner}/{repo}",
            "files_parsed": len(code_graph),
            "graph_data": code_graph
        }
            
    except httpx.RequestError as err:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Service is currently unavailable: {str(err)}"
        )

            

                
