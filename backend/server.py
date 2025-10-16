from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage
import tiktoken

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Get EMERGENT_LLM_KEY
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class ChatMessage(BaseModel):
    role: str
    content: str
    tokens: Optional[int] = 0
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ChatRequest(BaseModel):
    message: str
    session_id: str
    model: str = "gpt-4o-mini"

class ChatResponse(BaseModel):
    response: str
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int
    cost: float

class UsageStats(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    model: str
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int
    cost: float
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class OptimizeRequest(BaseModel):
    prompt: str

class OptimizeResponse(BaseModel):
    original_tokens: int
    optimized_prompt: str
    optimized_tokens: int
    savings_percent: float
    suggestions: List[str]

# Token counter helper
def count_tokens(text: str, model: str = "gpt-4o-mini") -> int:
    try:
        encoding = tiktoken.encoding_for_model(model)
    except KeyError:
        encoding = tiktoken.get_encoding("cl100k_base")
    return len(encoding.encode(text))

# Cost calculator (approximate pricing)
def calculate_cost(prompt_tokens: int, completion_tokens: int, model: str) -> float:
    # Pricing per 1M tokens (approximate)
    pricing = {
        "gpt-4o": {"prompt": 2.50, "completion": 10.00},
        "gpt-4o-mini": {"prompt": 0.15, "completion": 0.60},
        "gpt-4": {"prompt": 30.00, "completion": 60.00},
    }
    
    model_pricing = pricing.get(model, pricing["gpt-4o-mini"])
    prompt_cost = (prompt_tokens / 1_000_000) * model_pricing["prompt"]
    completion_cost = (completion_tokens / 1_000_000) * model_pricing["completion"]
    
    return prompt_cost + completion_cost

# Routes
@api_router.get("/")
async def root():
    return {"message": "TokenWise API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Chat endpoint
@api_router.post("/chat/message", response_model=ChatResponse)
async def send_message(request: ChatRequest):
    try:
        # Get conversation history
        history = await db.conversations.find(
            {"session_id": request.session_id},
            {"_id": 0}
        ).sort("timestamp", 1).to_list(100)
        
        # Count tokens in user message
        prompt_tokens = count_tokens(request.message, request.model)
        
        # Initialize LLM chat
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=request.session_id,
            system_message="You are a helpful AI assistant."
        )
        
        # Set model
        chat.with_model("openai", request.model)
        
        # Send message
        user_message = UserMessage(text=request.message)
        response = await chat.send_message(user_message)
        
        # Count tokens in response
        completion_tokens = count_tokens(response, request.model)
        total_tokens = prompt_tokens + completion_tokens
        
        # Calculate cost
        cost = calculate_cost(prompt_tokens, completion_tokens, request.model)
        
        # Save user message
        user_msg = {
            "session_id": request.session_id,
            "role": "user",
            "content": request.message,
            "tokens": prompt_tokens,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
        await db.conversations.insert_one(user_msg)
        
        # Save assistant message
        assistant_msg = {
            "session_id": request.session_id,
            "role": "assistant",
            "content": response,
            "tokens": completion_tokens,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
        await db.conversations.insert_one(assistant_msg)
        
        # Save usage stats
        usage_stat = UsageStats(
            session_id=request.session_id,
            model=request.model,
            prompt_tokens=prompt_tokens,
            completion_tokens=completion_tokens,
            total_tokens=total_tokens,
            cost=cost
        )
        stat_doc = usage_stat.model_dump()
        stat_doc['timestamp'] = stat_doc['timestamp'].isoformat()
        await db.usage_stats.insert_one(stat_doc)
        
        return ChatResponse(
            response=response,
            prompt_tokens=prompt_tokens,
            completion_tokens=completion_tokens,
            total_tokens=total_tokens,
            cost=cost
        )
    except Exception as e:
        logger.error(f"Error in chat: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# Get conversation history
@api_router.get("/chat/history/{session_id}")
async def get_conversation_history(session_id: str):
    messages = await db.conversations.find(
        {"session_id": session_id},
        {"_id": 0}
    ).sort("timestamp", 1).to_list(1000)
    return messages

# Get usage statistics
@api_router.get("/stats/usage")
async def get_usage_stats():
    # Get all usage stats
    stats = await db.usage_stats.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
    
    if not stats:
        return {
            "total_tokens": 0,
            "total_cost": 0,
            "avg_tokens_per_request": 0,
            "usage_over_time": [],
            "by_model": []
        }
    
    # Calculate aggregations
    total_tokens = sum(s["total_tokens"] for s in stats)
    total_cost = sum(s["cost"] for s in stats)
    avg_tokens = total_tokens / len(stats) if stats else 0
    
    # Group by date for chart
    usage_by_date = {}
    for stat in stats:
        date = stat["timestamp"][:10] if isinstance(stat["timestamp"], str) else stat["timestamp"].strftime("%Y-%m-%d")
        if date not in usage_by_date:
            usage_by_date[date] = {"tokens": 0, "cost": 0}
        usage_by_date[date]["tokens"] += stat["total_tokens"]
        usage_by_date[date]["cost"] += stat["cost"]
    
    usage_over_time = [
        {"date": date, "tokens": data["tokens"], "cost": data["cost"]}
        for date, data in sorted(usage_by_date.items())
    ]
    
    # Group by model
    by_model = {}
    for stat in stats:
        model = stat["model"]
        if model not in by_model:
            by_model[model] = {"tokens": 0, "cost": 0, "requests": 0}
        by_model[model]["tokens"] += stat["total_tokens"]
        by_model[model]["cost"] += stat["cost"]
        by_model[model]["requests"] += 1
    
    by_model_list = [
        {"model": model, **data}
        for model, data in by_model.items()
    ]
    
    return {
        "total_tokens": total_tokens,
        "total_cost": round(total_cost, 2),
        "avg_tokens_per_request": round(avg_tokens, 2),
        "total_requests": len(stats),
        "usage_over_time": usage_over_time,
        "by_model": by_model_list
    }

# Optimize prompt endpoint
@api_router.post("/optimizer/analyze", response_model=OptimizeResponse)
async def optimize_prompt(request: OptimizeRequest):
    try:
        original_tokens = count_tokens(request.prompt)
        
        # Use LLM to optimize the prompt
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id="optimizer",
            system_message="You are a prompt optimization expert. Given a prompt, suggest a more concise version that achieves the same goal with fewer tokens. Return ONLY the optimized prompt, nothing else."
        )
        chat.with_model("openai", "gpt-4o-mini")
        
        optimization_request = UserMessage(
            text=f"Optimize this prompt to use fewer tokens while maintaining its intent:\n\n{request.prompt}"
        )
        optimized_prompt = await chat.send_message(optimization_request)
        
        optimized_tokens = count_tokens(optimized_prompt)
        savings_percent = ((original_tokens - optimized_tokens) / original_tokens * 100) if original_tokens > 0 else 0
        
        # Generate suggestions
        suggestions = [
            "Remove unnecessary qualifiers and adjectives",
            "Use more concise language and shorter sentences",
            "Combine related instructions into single statements",
            "Remove redundant examples or explanations"
        ]
        
        # Save optimization history
        optimization_doc = {
            "original_prompt": request.prompt,
            "optimized_prompt": optimized_prompt,
            "original_tokens": original_tokens,
            "optimized_tokens": optimized_tokens,
            "savings_percent": savings_percent,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
        await db.optimizations.insert_one(optimization_doc)
        
        return OptimizeResponse(
            original_tokens=original_tokens,
            optimized_prompt=optimized_prompt,
            optimized_tokens=optimized_tokens,
            savings_percent=round(savings_percent, 2),
            suggestions=suggestions
        )
    except Exception as e:
        logger.error(f"Error in optimization: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# Get optimization history
@api_router.get("/optimizer/history")
async def get_optimization_history():
    optimizations = await db.optimizations.find(
        {}, {"_id": 0}
    ).sort("timestamp", -1).limit(20).to_list(20)
    return optimizations

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()