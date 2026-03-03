# main.py

from fastapi import FastAPI
from agent import process_query
from database import init_db
from analytics import get_ticket_stats

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

init_db()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/analyze")
def analyze(data: dict):
    query = data.get("query")
    result = process_query(query)
    return result


@app.get("/analytics")
def analytics():
    return get_ticket_stats()
