import os
import requests
from dotenv import load_dotenv

load_dotenv()

SLACK_WEBHOOK = os.getenv("SLACK_WEBHOOK_URL")


def send_slack_alert(ticket):

    if ticket["priority"] != "Critical":
        return

    message = {
        "text": f"""
🚨 CRITICAL FINANCIAL INCIDENT 🚨

Category: {ticket.get('category', 'N/A')}
Priority: {ticket.get('priority', 'N/A')}
Impact: {ticket.get('financial_security_impact', 'N/A')}
Urgency: {ticket.get('urgency_score', 'N/A')}
"""
    }

    requests.post(SLACK_WEBHOOK, json=message)
