from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.mentor_service import MentorService
from app.services.executor_service import ExecutorService

router = APIRouter()
mentor = MentorService()
executor = ExecutorService()


class CodeRequest(BaseModel):
    problem: str
    code: str
    language: str = "python"
    action: str  # explain | findBug | optimize | guide


class ExecuteRequest(BaseModel):
    code: str
    language: str = "python"


class ChatRequest(BaseModel):
    problem: str
    code: str
    language: str = "python"
    question: str
    history: list = []


@router.post("/analyze")
async def analyze_code(req: CodeRequest):
    try:
        result = await mentor.analyze(req.problem, req.code, req.language, req.action)
        return {"success": True, "result": result, "action": req.action}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/chat")
async def chat(req: ChatRequest):
    try:
        result = await mentor.chat(req.problem, req.code, req.language, req.question, req.history)
        return {"success": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/execute")
async def execute_code(req: ExecuteRequest):
    try:
        result = executor.execute(req.code, req.language)
        return {"success": True, **result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/health")
def health():
    return {"status": "ok"}
