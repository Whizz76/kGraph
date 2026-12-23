import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from contextlib import asynccontextmanager
from fastapi import FastAPI
from router.githubRouter import router as github_router
from router.geminiRouter import router as gemini_router
import dependency.gitClient as git_client
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
load_dotenv() 

@asynccontextmanager
async def lifespan(app:FastAPI):
    yield
    if git_client._http_client is not None:
        await git_client._http_client.aclose()

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(github_router)
app.include_router(gemini_router)
