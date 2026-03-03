import sqlite3
import json
from datetime import datetime

def init_db():
    conn = sqlite3.connect("tickets.db")
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS tickets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        data TEXT,
        created_at TEXT
    )
    """)

    conn.commit()
    conn.close()


def save_ticket(ticket):
    conn = sqlite3.connect("tickets.db")
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO tickets (data, created_at) VALUES (?, ?)",
        (json.dumps(ticket), datetime.utcnow().isoformat())
    )

    conn.commit()
    conn.close()
