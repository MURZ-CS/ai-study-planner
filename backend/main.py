from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import study_plan
import uvicorn

app = FastAPI(title="AI Study Planner API", version="1.0.0")

# CORS configuration - Allow your frontend URL
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",           # Local development
        "https://your-frontend.vercel.app", # Your deployed frontend (update this)
        "https://ai-study-planner.vercel.app", # Generic pattern
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(study_plan.router)

@app.get("/")
async def root():
    return {"message": "AI Study Planner API", "status": "running"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)