# Regional Language AI for Essential Public Information — FastAPI Backend

**Track 03 – AI for Social Impact & Regional Innovation | PS 03**

This repository contains the modular, integration-ready **FastAPI backend API layer** for the Regional Language Public Information platform. It is intentionally decoupled from AI model serving, RAG/embeddings, speech recognition/TTS, and frontend code so each module can be developed independently and integrated cleanly.

---

## Architecture Overview

```text
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI app factory, CORS, request-ID middleware, router mounting
│   ├── config.py               # Environment-driven Pydantic Settings + language catalog
│   ├── api/
│   │   ├── __init__.py
│   │   └── routes.py           # System (/, /health) and versioned (/api/v1/*) HTTP routes
│   ├── core/
│   │   ├── __init__.py
│   │   ├── exceptions.py       # Domain exceptions & centralized JSON error handlers
│   │   └── logging.py          # Structured logging with per-request correlation IDs
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── request.py          # Validated Pydantic request contracts
│   │   └── response.py         # Typed Pydantic response & error envelopes
│   └── services/
│       ├── __init__.py
│       └── ai_pipeline.py      # AI integration Protocol, placeholder stub, & HTTP bridge
├── tests/
│   ├── __init__.py
│   ├── conftest.py             # Deterministic test fixtures
│   └── test_api.py             # Automated test suite (endpoints, validation, errors, CORS)
├── .env.example                # Environment variable template (no hardcoded secrets)
├── .gitignore
├── requirements.txt
└── README.md
```

### Key Engineering Decisions

- **API Versioning**: All application endpoints live under `/api/v1`, while service health/discovery endpoints sit at `/` and `/health`.
- **Centralized Exception Handling**: Every validation error (`422`), HTTP error (`404`, etc.), domain error (`UNSUPPORTED_LANGUAGE`, `QUERY_TOO_LONG`, `SERVICE_UNAVAILABLE`, `UPSTREAM_INTEGRATION_ERROR`), and unexpected exception (`500`) is normalized into a single `ErrorResponse` JSON envelope with an `X-Request-ID` correlation header.
- **No Hardcoded Credentials**: All configuration, origins, feature flags, and downstream AI credentials are loaded from environment variables via `python-dotenv`.
- **Integration-Ready Interface**: `app/services/ai_pipeline.py` defines `AIPipelineService` (a Python `Protocol`) injected via FastAPI `Depends(get_ai_pipeline_service)`. Currently it defaults to `PlaceholderAIPipelineService`.

---

## Setup & Running Locally

### 1. Create and activate a virtual environment (Python 3.11+)

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### 2. Configure environment variables

```powershell
Copy-Item .env.example .env
```

Edit `.env` as needed (defaults work out of the box for local development).

### 3. Run the development server

```powershell
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Interactive OpenAPI documentation is automatically served at:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`
- **OpenAPI JSON**: `http://localhost:8000/openapi.json`

### 4. Run tests

```powershell
pytest -v
```

---

## API Contracts

### `GET /` — API Information
Returns service name, version, environment, and discovery links.

### `GET /health` — Health Check
Returns service status (`"healthy"`), UTC timestamp, and `ai_integration_status` (`"placeholder"` or `"configured"`).

### `GET /api/v1/config` — Safe Frontend Configuration
Returns non-sensitive configuration for the frontend: `default_language`, `supported_languages` (code, English name, native script name), `max_query_length`, and `features`.

### `POST /api/v1/query` — Submit a Regional-Language Query

**Request (`QueryRequest`)**
```json
{
  "query": "user question",
  "language": "pa"
}
```
Optional fields: `session_id` (string), `metadata` (object).

**Response (`200 OK` — `QueryResponse` in placeholder mode)**
```json
{
  "success": true,
  "answer": "Response will be provided by the integrated AI module",
  "language": "pa",
  "sources": [],
  "is_mock": true,
  "error": null
}
```
When an external AI service is configured via `AI_SERVICE_URL`, `is_mock` is `false`. When the AI/RAG pipeline provides citations, `sources` accepts objects with `{ "title", "url", "snippet", "score" }` (and allows extra fields).

### `POST /api/v1/feedback` — Submit User Feedback

Validates and acknowledges user feedback (`202 Accepted`).

> **Note:** Feedback is currently **acknowledged only and not stored** in any database, file, or in-memory store (`"persisted": false`). Only summary metadata (`feedback_id`, `language`, `rating`, `category`) is written to application logs.

**Request (`FeedbackRequest`)**
```json
{
  "query": "How do I apply for a ration card?",
  "language": "pa",
  "rating": 5,
  "helpful": true,
  "category": "accuracy",
  "comment": "Clear and accurate information."
}
```

**Response (`202 Accepted` — `FeedbackResponse`)**
```json
{
  "success": true,
  "feedback_id": "550e8400-e29b-41d4-a716-446655440000",
  "persisted": false,
  "message": "Feedback acknowledged (not persisted to storage).",
  "received_at": "2026-12-11T04:30:00Z",
  "error": null
}
```

### Standard Error Envelope (`4xx` / `5xx`)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed.",
    "details": [
      {
        "field": "body.query",
        "message": "Field required",
        "type": "missing"
      }
    ]
  },
  "request_id": "2c5f..."
}
```

---

## Integrating the AI Team's Module Later

There are two zero-friction ways for the AI / RAG / Speech teams to connect their module:

### Option A: Connect via HTTP Microservice (No backend code changes required)
1. Expose a `POST /query` endpoint from the AI service that accepts `QueryRequest` JSON (`{ "query": "...", "language": "..." }`) and returns `QueryResponse` JSON (`{ "success": true, "answer": "...", "language": "...", "sources": [...], "error": null }`).
2. Set `AI_SERVICE_URL` (and optionally `AI_SERVICE_API_KEY`) in `.env`.
3. `get_ai_pipeline_service` automatically switches from `PlaceholderAIPipelineService` to `HttpAIPipelineService`.

### Option B: Connect In-Process as a Python Module
1. Create a class implementing `AIPipelineService.generate_answer(self, request: QueryRequest) -> QueryResponse` in `app/services/`.
2. Return that adapter from `get_ai_pipeline_service()` in `app/services/ai_pipeline.py`.
3. If the AI team extends the response schema (e.g., adding `confidence` or `audio_url`), add the optional fields to `QueryResponse` in `app/schemas/response.py`.
