# agent_core.py

import os
import json
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    base_url="http://localhost:11434/v1",
    api_key="ollama"
)

MODEL = os.getenv("MODEL_NAME", "gemma:2b")


def analyze_issue(query: str):

    prompt = f"""
Return ONLY valid JSON.

Fields:
customer_summary
category
priority (Low, Medium, High, Critical)
risk_level
routing_team
financial_security_impact
risk_mitigation_measures
suggested_support_actions
estimated_resolution_time
current_status
urgency_score (1-10)

Customer Query:
{query}

IMPORTANT: Provide 'suggested_support_actions' from the perspective of a Support Agent assisting a customer. Focus on internal tools and processes.
LOGICAL ALIGNMENT: 
- If 'risk_level' is "High", 'priority' must be "High".
- If 'risk_level' is "Low", 'priority' must be "Low".
"""

    try:
        response = client.chat.completions.create(
            model=MODEL,
        messages=[
            {"role": "system", "content": """You are a fintech AI triage engine for a Customer Support team.
Your goal is to analyze customer queries and provide actionable insights for the SUPPORT AGENT.
The 'suggested_support_actions' field must contain internal steps the AGENT should take (e.g., 'Verify CID', 'Check transaction logs', 'Initiate refund via internal portal'), NOT advice for the customer.
Return ONLY valid JSON."""},
            {"role": "user", "content": prompt}
        ],
            temperature=0.2
        )
        content = response.choices[0].message.content
    except Exception as e:
        return {"error": f"LLM API Error: {str(e)}", "raw": ""}

    try:
        return json.loads(content)
    except:
        return {"error": "Invalid JSON from LLM", "raw": content}