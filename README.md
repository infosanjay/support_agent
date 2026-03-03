# Wealthsimple AI Support Copilot

## Overview

The **Wealthsimple AI Support Copilot** is an intelligent assistant designed to help customer support teams process, categorize, and answer user queries more effectively. It leverages AI language models combined with rule-based heuristics to:

1. **Categorize Issues**: Determines what type of problem the user is facing (e.g., Transaction Failure, Account Access, Security Alert).
2. **Detect Priority**: Evaluates the severity of the issue to classify it as High, Medium, or Low.
3. **Route Team**: Routes the inquiry to the appropriate internal department.
4. **AI Insights**: Provides an LLM-generated analysis with actionable insights, duration estimates, risk measures, and current status based on the user's issue.

The application serves as both an API backend (FastAPI) and an interactive web interface (Streamlit).

---

## Architecture / Project Structure

- **`requirements.txt`**: Defines the Python dependencies required to run the project.
- **`.env`**: Contains environment variables, specifically the `MODEL_NAME`.
- **`tools.py`**: Defines manual, rule-based heuristics for categorizing the issue, deciding its priority level, and routing it to the appropriate team.
- **`agent_core.py`**: Interfaces with a local OpenAI-compatible endpoint (Ollama) to generate dynamic AI assistance based on the user's query context using **Gemma**.
- **`response.py`**: Defines a Pydantic data model schema (`SupportResponse`) to structure the response payload.
- **`agent.py`**: A wrapper module that unifies the heuristical approaches (`tools.py`) with the AI functionality (`agent_core.py`) into a single query processing function.
- **`main.py`**: Sets up the FastAPI web server to expose an `/analyze` endpoint for programmatic access.
- **`ui.py`**: Builds the frontend user interface using Streamlit, which communicates with the backend FastAPI endpoint.

---

## Setup Instructions

### Prerequisites
Make sure you have Python 3.8+ installed on your system.
You will also need to install [Ollama](https://ollama.com/) to run the Gemma AI model locally for free.

### 1. Start the Gemma Model
After installing Ollama, open a terminal and run the following command to download and start serving the free Gemma model locally:
```bash
ollama run gemma:2b
```

### 2. Configure the Environment Values
Ensure your `.env` file looks like the following:
```
MODEL_NAME=gemma:2b
```
*(No API key is required!)*

### 3. Install Python Dependencies
Install all required libraries using `pip`:

```bash
pip install -r requirements.txt
```

---

## How to Run the Application

The application requires two components to run concurrently: the backend server and the frontend UI.

### Step 1: Start the FastAPI Backend Server
Open a terminal in the `support_agent` folder and start `uvicorn` as a module:

```bash
python -m uvicorn main:app --reload
```

The backend server will run on `http://localhost:8000`. You can inspect the Swagger documentation interactively by navigating to `http://localhost:8000/docs` in your browser.

### Step 2: Start the Streamlit Frontend UI
Leave the FastAPI server terminal running (as well as the Ollama service). Open a **new** terminal window matching the same `support_agent` folder and execute:

```bash
streamlit run ui.py
```

Streamlit will launch locally (typically at `http://localhost:8501`). On the web interface, you'll be able to input mock customer support tickets and analyze them powered fully by local AI!
