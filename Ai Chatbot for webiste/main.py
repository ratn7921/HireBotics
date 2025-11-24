from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import AgentRequest
from agent import get_response_from_ai_agent

app = FastAPI()

# Allow requests from frontend (adjust for production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/ask")
def ask_agent(req: AgentRequest):
    try:
        response = get_response_from_ai_agent(
            llm_id=req.model_id,
            query=req.query,
            allow_search=req.allow_search,
            system_prompt=req.system_prompt,
            provider=req.provider
        )
        return {"response": response}
    except Exception as e:
        return {"response": str(e)}

@app.get("/")
def root():
    return {"message": "AI Chatbot API is running"}
