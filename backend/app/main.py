from fastapi import FastAPI

app = FastAPI(
    title="AI Threat Intelligence Platform",
    version="1.0.0"
)

@app.get("/")
def home():
    return {"message": "AI Threat Intelligence Platform Running"}