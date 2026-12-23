from fastapi import APIRouter, HTTPException
import json
import dotenv
import os
from google import genai
from google.genai import types
from classes.layoutReq import LayoutRequest
from classes.chatReq import ChatRequest

# Ensure env parameters are active locally first
dotenv.load_dotenv()

router = APIRouter(
    prefix="/gemini/requests",
    tags=["Gemini Requests"]
)

# HELPER FUNCTION: Instantiates the client lazily on call execution
def get_gemini_client():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=500, 
            detail="Missing GEMINI_API_KEY configuration variable inside local environment .env file mapping targets."
        )
    return genai.Client(api_key=api_key)

# ───────────────────────────────────────────────────────────────────────
# ENDPOINT 1: THE AI LAYOUT ENGINE
# ───────────────────────────────────────────────────────────────────────
@router.post("/generate-graph")
async def generate_graph_layout(payload: LayoutRequest):
    try:
        # Initialize client cleanly on active execution thread context
        client = get_gemini_client()

        system_instruction = (
            "You are an expert Graph Theory Visualisation Engine. Your sole purpose is to read a "
            "dictionary of parsed codebase components and mathematically calculate coordinates for a React Flow canvas grid. "
            "You must strictly output clean, valid JSON strings. Do not include markdown code block syntax formatting wrappers like ```json."
        )

        prompt = f"""
        Analyze this repository structural map for the project '{payload.repo}':
        {payload.graph_data}

        Generate node layout coordinates and structural edge links based on the '{payload.mode}' layout strategy:
        1. If 'layered': stack files horizontally, and cascade classes and functions vertically beneath them (Y values grow down).
        2. If 'cluster': group related components together into separate horizontal grid neighbourhoods.
        3. If 'complexity': place heavily interconnected or large files in the center, and orbit smaller utilities outward.

        Strict Layout Requirements:
        - The absolute root node representing the repository must have id='repo-root' and sit at position x=500, y=50.
        - Space out all other child components perfectly so there are NO overlapping node positions.
        - Connect file components back to the 'repo-root' using edges.
        - Connect classes and functions back to their respective file nodes using edges.

        Your response must match this exact JSON structure:
        {{
          "nodes": [
            {{ "id": "string", "position": {{ "x": int, "y": int }}, "data": {{ "label": "string" }} }}
          ],
          "edges": [
            {{ "id": "string", "source": "string", "target": "string", "animated": true }}
          ]
        }}
        """

        config = types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.1,  
            response_mime_type="application/json"
        )

        response = client.models.generate_content(
            model='gemini-3.6-flash',
            contents=prompt,
            config=config,
        )

        response_text = response.text.strip()
        
        # Robust safety trimming if the model outputs code block formatting back ticks
        if "```json" in response_text:
            response_text = response_text.split("```json", 1)[1]
        if "```" in response_text:
            response_text = response_text.rsplit("```", 1)[0]
            
        response_text = response_text.strip()

        return json.loads(response_text)

    except Exception as e:
        print(f"❌ Backend Layout Engine Exception: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# ───────────────────────────────────────────────────────────────────────
# ENDPOINT 2: ARCHITECTURAL CODE Q&A CHATBOT
# ───────────────────────────────────────────────────────────────────────
@router.post("/chat")
async def chat_with_codebase(payload: ChatRequest):
    try:
        client = get_gemini_client()

        system_instruction = (
            "You are a Senior System Architect. You are given a structural layout map showing "
            "all active files, class structures, function symbols, and imported libraries in the user's codebase. "
            "Answer user questions accurately based on this layout index. Do not assume files or code exists "
            "unless it is explicitly tracked within the provided dataset summary."
        )

        context_data = f"Codebase Structural Context Data:\n{payload.graph_data}\n\n"
        full_prompt = f"{context_data}User Question: {payload.message}"

        config = types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.3
        )

        response = client.models.generate_content(
            model='gemini-3.6-flash',
            contents=full_prompt,
            config=config,
        )

        return {"reply": response.text}
    except Exception as e:
        print(f"❌ Backend Chat Engine Exception: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
