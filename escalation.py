# escalation.py


def check_escalation(ticket: dict) -> str:

    if ticket.get("priority") == "Critical":
        return "Immediate Executive Escalation"

    try:
        urgency = int(ticket.get("urgency_score", 0))
    except (ValueError, TypeError):
        urgency = 0

    if urgency >= 8:
        return "High Priority Escalation"

    return "Standard Handling"
