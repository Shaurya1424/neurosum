from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import analyze, summarize

app = FastAPI(
    title="NeuroSum API",
    description="Hybrid NLP Text Summarization System",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(summarize.router)
app.include_router(analyze.router)


@app.get("/")
def root():
    return {"message": "NeuroSum API is running"}
