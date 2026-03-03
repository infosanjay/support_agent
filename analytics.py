import sqlite3
import json

def get_ticket_stats():

    conn = sqlite3.connect("tickets.db")
    cursor = conn.cursor()

    cursor.execute("SELECT data FROM tickets")
    rows = cursor.fetchall()

    conn.close()

    high = 0
    low = 0

    for row in rows:
        ticket = json.loads(row[0])
        if ticket.get("priority") in ["High", "Critical"]:
            high += 1
        else:
            low += 1

    return {"high_risk": high, "low_risk": low}