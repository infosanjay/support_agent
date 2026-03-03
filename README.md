# Support_Agent

## Overview

The **Support_Agent** is an intelligent triage and resolution engine designed for fintech support teams. It leverages a local Large Language Model (Gemma 2B) combined with rule-based heuristics to automate the intake, analysis, and routing of customer support tickets.

### Key Capabilities:
1. **Intelligent Categorization**: Identifies ticket types (e.g., Transaction Failure, Account Access, Security Alert).
2. **Priority & Risk Sync**: Synchronizes internal priority with real-time risk assessment.
3. **Internal Suggested Actions**: Provides support agents with concrete operational steps (e.g., "Verify CID", "Check logs").
4. **Real-Time BI Dashboard**: Features persistent analytics for tracking risk patterns and ticket volumes.
5. **Critical Escalation**: Automatically detects high-urgency cases and triggers Slack alerts.

---

## Architecture & Structure

- **Backend**: FastAPI server (`main.py`) orchestrating the AI logic and database services.
- **Frontend**: React/Vite dashboard (`frontend/`) featuring a premium light-mode aesthetic and real-time BI sidebar.
- **AI Engine**: **Ollama (Gemma 2B)** running locally for 100% data privacy and low latency.
- **Database**: SQLite repository (`tickets.db`) for persistent ticket storage and analytics.
- **Integration**: Slack webhooks (`slack_alert.py`) for automated incident response.

---

## Setup Instructions

### Prerequisites
- Python 3.12+
- Node.js & npm
- [Ollama](https://ollama.com/) (installed and running)

### 1. Initialize the AI Model
```bash
ollama run gemma:2b
```

### 2. Start the Backend (FastAPI)
```bash
# From the root directory
.\.venv\Scripts\activate
pip install -r requirements.txt
py -3.12 -m uvicorn main:app --reload --port 8000
```

### 3. Start the Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

---

## 🚀 How to Use
1. Access the dashboard at `http://localhost:5173`.
2. Input a customer issue into the triage box.
3. Review the **AI Strategic Insights** for internal resolution steps.
4. Monitor the **Risk Analytics** sidebar for real-time ticket patterns.
5. Use the **"New Analysis"** button to rapidly clear and process subsequent tickets.
