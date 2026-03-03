# agent.py

from tools import categorize_issue, detect_priority, route_team
from agent_core import analyze_issue
from escalation import check_escalation
from slack_alert import send_slack_alert
from database import save_ticket
from audit_logger import log_event


def process_query(query: str):

    log_event(f"Processing query: {query}")

    # Rule-based classification (fast, keyword-driven)
    category = categorize_issue(query)
    priority = detect_priority(query)
    routing_team = route_team(category)

    # LLM deep analysis (returns JSON dict)
    llm_result = analyze_issue(query)

    # Sync Priority with Risk Level (User Requirement)
    llm_risk = llm_result.get("risk_level", "").lower()
    if llm_risk == "high":
        llm_result["priority"] = "High"
    elif llm_risk == "low":
        llm_result["priority"] = "Low"

    # Build unified ticket from LLM result, falling back to rule-based values
    ticket = {
        "priority":      llm_result.get("priority", priority),
        "urgency_score": llm_result.get("urgency_score", 0),
    }

    escalation = check_escalation(ticket)

    # Fire Slack alert for Critical tickets
    send_slack_alert({**llm_result, **ticket})

    # Persist ticket to SQLite
    save_ticket({**llm_result, **ticket, "escalation": escalation})

    return {
        # Rule-based quick fields
        "Category":    category,
        "Priority":    priority,
        "Routing Team": routing_team,

        # Full LLM JSON analysis
        "LLM Analysis": llm_result,

        # Escalation decision
        "Escalation": escalation,
    }
