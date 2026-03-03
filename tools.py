# tools.py

def categorize_issue(query: str) -> str:
    keywords = {
        "Transaction Failure": ["failed", "transaction", "payment", "not processed"],
        "Account Access": ["login", "password", "locked", "2fa"],
        "Security Alert": ["fraud", "unauthorized", "hacked"],
        "Withdrawal/Deposit": ["withdraw", "deposit", "bank transfer"],
    }

    for category, words in keywords.items():
        for word in words:
            if word.lower() in query.lower():
                return category

    return "General Inquiry"


def detect_priority(query: str) -> str:
    high_risk_words = ["fraud", "unauthorized", "hacked", "money lost"]

    for word in high_risk_words:
        if word in query.lower():
            return "High"

    if "failed" in query.lower():
        return "Medium"

    return "Low"


def route_team(category: str) -> str:
    routing = {
        "Transaction Failure": "Operations",
        "Account Access": "Technical Support",
        "Security Alert": "Security Team",
        "Withdrawal/Deposit": "Finance Operations",
        "General Inquiry": "Customer Support"
    }

    return routing.get(category, "Customer Support")
