# API Contract Specification

**Project:** Regional Language AI for Essential Public Information (Track 03 – PS 03)  
**API Version:** `v1` (prefix `/api/v1`, configurable via `API_V1_PREFIX`)  
**Interactive Docs:** `/docs` (Swagger UI), `/redoc` (ReDoc), `/openapi.json` (OpenAPI schema)

All responses include an `X-Request-ID` header (echoed from the request `X-Request-ID` header if provided, or generated as a UUIDv4).

---

## Table of Contents

1. [Endpoints Overview](#1-endpoints-overview)
2. [System Endpoints (`GET /`, `GET /health`)](#2-system-endpoints)
3. [`GET /api/v1/config`](#3-get-apiv1config)
4. [`POST /api/v1/query`](#4-post-apiv1query)
5. [`POST /api/v1/feedback`](#5-post-apiv1feedback)
6. [Language Field Behavior](#6-language-field-behavior)
7. [Source Citation Structure (`SourceReference`)](#7-source-citation-structure-sourcereference)
8. [Standard Error Format & HTTP Status Codes](#8-standard-error-format--http-status-codes)
9. [AI Team Downstream Service Contract](#9-ai-team-downstream-service-contract)

---

## 1. Endpoints Overview

| Method | Path | Purpose | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Basic API information & discovery links | `200 OK` |
| `GET` | `/health` | Backend health & AI integration mode | `200 OK` |
| `GET` | `/api/v1/config` | Safe public configuration for frontend clients | `200 OK` |
| `POST` | `/api/v1/query` | Validate query & delegate to AI pipeline | `200 OK` |
| `POST` | `/api/v1/feedback` | Validate & acknowledge user feedback (not persisted) | `202 Accepted` |

---

## 2. System Endpoints

### `GET /` — API Information

- **Request body:** None
- **Success status:** `200 OK` (`APIRootResponse`)

```json
{
  "name": "Regional Language Public Info API",
  "version": "0.1.0",
  "status": "ok",
  "environment": "development",
  "api_prefix": "/api/v1",
  "docs_url": "/docs",
  "health_url": "/health"
}
```

### `GET /health` — Health Check

- **Request body:** None
- **Success status:** `200 OK` (`HealthResponse`)

```json
{
  "status": "healthy",
  "service": "Regional Language Public Info API",
  "version": "0.1.0",
  "timestamp": "2026-12-11T07:30:00.123456Z",
  "ai_integration_status": "placeholder"
}
```

| Field | Type | Notes |
| :--- | :--- | :--- |
| `status` | `string` | Always `"healthy"` when the API process is serving requests. |
| `service` | `string` | Configured `APP_NAME`. |
| `version` | `string` | Configured `APP_VERSION`. |
| `timestamp` | `string` (ISO-8601 UTC) | Server UTC timestamp at response time. |
| `ai_integration_status` | `string` | `"placeholder"` when `AI_SERVICE_URL` is unset; `"configured"` when `AI_SERVICE_URL` is set. |

---

## 3. `GET /api/v1/config`

Returns non-sensitive runtime configuration for frontend initialization. Credentials and internal URLs (`AI_SERVICE_API_KEY`, `AI_SERVICE_URL`) are never exposed.

- **Request body:** None
- **Success status:** `200 OK` (`ConfigResponse`)

```json
{
  "app_name": "Regional Language Public Info API",
  "version": "0.1.0",
  "default_language": "en",
  "supported_languages": [
    { "code": "en", "name": "English", "native_name": "English" },
    { "code": "hi", "name": "Hindi", "native_name": "हिन्दी" },
    { "code": "pa", "name": "Punjabi", "native_name": "ਪੰਜਾਬੀ" }
  ],
  "max_query_length": 1000,
  "features": {
    "feedback_enabled": true,
    "voice_input_enabled": false,
    "ai_pipeline_connected": false
  }
}
```

---

## 4. `POST /api/v1/query`

Validates a user's question and regional language code, then delegates answer generation to the active `AIPipelineService` implementation.

### Request JSON (`QueryRequest`)

`extra="forbid"` is enforced — any unrecognized top-level field returns `422 Unprocessable Content`.

```json
{
  "query": "How do I apply for a ration card in Punjab?",
  "language": "pa",
  "session_id": "sess-12345",
  "metadata": {
    "district": "Amritsar",
    "channel": "web"
  }
}
```

| Field | Type | Required | Validation Rules |
| :--- | :--- | :--- | :--- |
| `query` | `string` | Yes | Leading/trailing whitespace is stripped. Must not be empty/whitespace-only (`min_length=1`, `max_length=2000` at schema level). Also checked against runtime `MAX_QUERY_LENGTH` (default `1000`), returning `422 QUERY_TOO_LONG` if exceeded. |
| `language` | `string` | Yes | `min_length=2`, `max_length=10`. Stripped, lowercased, matched against `^[a-z]{2,3}(-[a-z]{2,4})?$`, and checked against `SUPPORTED_LANGUAGES`. See [Section 6](#6-language-field-behavior). |
| `session_id` | `string \| null` | No | Default `null`. Max `128` characters. |
| `metadata` | `object \| null` | No | Default `null`. Arbitrary key-value JSON object for client context. |

### Response JSON (`200 OK` — `QueryResponse`)

**Placeholder mode** (when `AI_SERVICE_URL` is not configured):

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

**Configured / live AI mode** (when `AI_SERVICE_URL` is configured):

```json
{
  "success": true,
  "answer": "You can apply for a ration card via the Punjab e-Sewa portal...",
  "language": "pa",
  "sources": [
    {
      "title": "Punjab Ration Card Scheme Guidelines",
      "url": "https://example.gov.in/ration-card",
      "snippet": "Applicants must submit proof of residence...",
      "score": 0.92
    }
  ],
  "is_mock": false,
  "error": null
}
```

| Field | Type | Default | Notes |
| :--- | :--- | :--- | :--- |
| `success` | `boolean` | — | `true` when processed successfully. |
| `answer` | `string \| null` | `null` | Answer text in the requested language. |
| `language` | `string` | — | Normalized language code of the response. |
| `sources` | `array<SourceReference>` | `[]` | Supporting citations; see [Section 7](#7-source-citation-structure-sourcereference). |
| `is_mock` | `boolean` | `false` | `true` when produced by `PlaceholderAIPipelineService`; `false` for live AI responses (unless upstream explicitly returns `true`). |
| `error` | `ErrorDetail \| string \| null` | `null` | Error payload when `success` is `false`; `null` on success. |

### Endpoint Status Codes

- `200 OK`: Query processed (placeholder or live AI).
- `422 Unprocessable Content`: Invalid JSON, missing/extra fields, whitespace-only query (`VALIDATION_ERROR`), query exceeds `MAX_QUERY_LENGTH` (`QUERY_TOO_LONG`), or unsupported language (`UNSUPPORTED_LANGUAGE`).
- `502 Bad Gateway`: Configured AI service returned `4xx`/`3xx` or invalid JSON/schema (`UPSTREAM_INTEGRATION_ERROR`).
- `503 Service Unavailable`: Configured AI service is unreachable or returned `5xx` (`SERVICE_UNAVAILABLE`).
- `504 Gateway Timeout`: Configured AI service timed out (`UPSTREAM_TIMEOUT`).

---

## 5. `POST /api/v1/feedback`

Validates and acknowledges user feedback.

> **Persistence Notice:** Feedback is currently **acknowledged only and not stored** in any database, file, or in-memory store (`"persisted": false`). Only summary metadata (`feedback_id`, `language`, `rating`, `category`) is logged.

### Request JSON (`FeedbackRequest`)

`extra="forbid"` is enforced — any unrecognized top-level field returns `422 Unprocessable Content`.

```json
{
  "query": "How do I apply for a ration card?",
  "language": "pa",
  "rating": 5,
  "helpful": true,
  "answer": "You can apply via the Punjab e-Sewa portal...",
  "query_id": "req-98765",
  "category": "accuracy",
  "comment": "Clear and accurate information."
}
```

| Field | Type | Required | Validation Rules |
| :--- | :--- | :--- | :--- |
| `query` | `string` | Yes | `min_length=1`, `max_length=2000`. Stripped; must not be empty or whitespace-only. |
| `language` | `string` | Yes | `min_length=2`, `max_length=10`. Normalized and validated against `SUPPORTED_LANGUAGES`. See [Section 6](#6-language-field-behavior). |
| `rating` | `integer` | Yes | Integer in range `1` to `5` (`ge=1, le=5`). |
| `helpful` | `boolean \| null` | No | Default `null`. |
| `answer` | `string \| null` | No | Default `null`. `max_length=5000`. Whitespace-only values normalize to `null`. |
| `query_id` | `string \| null` | No | Default `null`. `max_length=128`. |
| `category` | `string \| null` | No | Default `null`. Must be one of: `"accuracy"`, `"language_quality"`, `"relevance"`, `"completeness"`, `"other"`. |
| `comment` | `string \| null` | No | Default `null`. `max_length=2000`. Whitespace-only values normalize to `null`. |

### Response JSON (`202 Accepted` — `FeedbackResponse`)

```json
{
  "success": true,
  "feedback_id": "550e8400-e29b-41d4-a716-446655440000",
  "persisted": false,
  "message": "Feedback acknowledged (not persisted to storage).",
  "received_at": "2026-12-11T07:30:00.123456Z",
  "error": null
}
```

| Field | Type | Default | Notes |
| :--- | :--- | :--- | :--- |
| `success` | `boolean` | `true` | `true` when feedback passes validation and is acknowledged. |
| `feedback_id` | `string` | — | Generated UUIDv4 correlation ID. |
| `persisted` | `boolean` | `false` | Explicitly `false` until persistent storage is implemented. |
| `message` | `string` | `"Feedback acknowledged (not persisted to storage)."` | Human-readable status. |
| `received_at` | `string` (ISO-8601 UTC) | — | Server UTC timestamp when feedback was received. |
| `error` | `ErrorDetail \| string \| null` | `null` | `null` on success. |

### Endpoint Status Codes

- `202 Accepted`: Validated and acknowledged (not persisted).
- `422 Unprocessable Content`: Invalid JSON, missing/extra fields, invalid `rating`/`category`, whitespace-only `query` (`VALIDATION_ERROR`), or unsupported language (`UNSUPPORTED_LANGUAGE`).
- `503 Service Unavailable`: `ENABLE_FEEDBACK` is `false` (`FEATURE_DISABLED`).

---

## 6. Language Field Behavior

Both `POST /api/v1/query` and `POST /api/v1/feedback` apply the same two-stage validation on `language`:

1. **Schema-level normalization & format check (`Request` models):**
   - Incoming raw string length must satisfy `2 <= len(raw) <= 10` before trimming.
   - Leading/trailing whitespace is stripped and characters are lowercased (e.g., `" PA "` becomes `"pa"`).
   - The normalized value must match `^[a-z]{2,3}(-[a-z]{2,4})?$` (ISO 639-1/639-2 or lowercase BCP-47 subtag, e.g. `"en"`, `"pa"`, `"hi"`, `"pa-in"`). Failures return `422` with `error.code = "VALIDATION_ERROR"`.
2. **Runtime catalog check (`routes.py`):**
   - The normalized code must exist in `Settings.supported_languages` (configured via `SUPPORTED_LANGUAGES` in `.env`).
   - Default supported codes: `en`, `hi`, `pa`, `bn`, `ta`, `te`, `mr`, `gu`, `kn`, `ml`, `or`, `ur`, `as`.
   - If valid in format (e.g., `"fr"`) but not in `supported_languages`, the endpoint returns `422` with `error.code = "UNSUPPORTED_LANGUAGE"` and `error.details`:
     ```json
     {
       "language": "fr",
       "supported_languages": ["en", "hi", "pa", "..."]
     }
     ```
3. **Discovery:** Frontend clients should read `supported_languages` and `default_language` from `GET /api/v1/config`.

---

## 7. Source Citation Structure (`SourceReference`)

Each item in `QueryResponse.sources` uses `SourceReference` with `ConfigDict(extra="allow")`:

```json
{
  "title": "PM-KISAN Official Guidelines",
  "url": "https://pmkisan.gov.in/",
  "snippet": "Eligible landholding farmer families receive...",
  "score": 0.91,
  "document_id": "doc-104"
}
```

| Field | Type | Required | Constraints / Notes |
| :--- | :--- | :--- | :--- |
| `title` | `string \| null` | No | Source document or public scheme title. |
| `url` | `string \| null` | No | Official public information URL. |
| `snippet` | `string \| null` | No | Relevant excerpt from the retrieved source. |
| `score` | `number \| null` | No | Optional relevance score in `[0.0, 1.0]` (`ge=0.0, le=1.0`). |
| *(extra fields)* | `any` | No | Additional RAG metadata (e.g., `document_id`, `page`, `department`) is permitted and preserved in responses. |

---

## 8. Standard Error Format & HTTP Status Codes

All error responses (`4xx` and `5xx`) are normalized by centralized exception handlers in `app/core/exceptions.py` into `ErrorResponse`:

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
  "request_id": "7f3b9c80-2a14-4e2b-9d11-123456789abc"
}
```

### Error Codes & Status Mapping

| HTTP Status | `error.code` | Cause |
| :--- | :--- | :--- |
| `400` | `BAD_REQUEST` | Generic bad HTTP request |
| `404` | `NOT_FOUND` | Unknown endpoint path |
| `405` | `METHOD_NOT_ALLOWED` | Unsupported HTTP method for a valid route |
| `422` | `VALIDATION_ERROR` | Malformed JSON, missing/invalid fields, or forbidden extra fields |
| `422` | `UNSUPPORTED_LANGUAGE` | Language code format is valid, but not in `SUPPORTED_LANGUAGES` |
| `422` | `QUERY_TOO_LONG` | `len(query)` exceeds configured `MAX_QUERY_LENGTH` |
| `500` | `INTERNAL_SERVER_ERROR` | Unhandled server exception (stack trace is logged server-side, never returned) |
| `502` | `UPSTREAM_INTEGRATION_ERROR` | Downstream AI service returned non-5xx error status (`4xx`/`3xx`) or invalid `QueryResponse` JSON |
| `503` | `FEATURE_DISABLED` | `POST /api/v1/feedback` called when `ENABLE_FEEDBACK=false` |
| `503` | `SERVICE_UNAVAILABLE` | Downstream AI service unreachable (connection error) or returned `5xx` |
| `504` | `UPSTREAM_TIMEOUT` | Downstream AI service exceeded `AI_SERVICE_TIMEOUT_SECONDS` |

---

## 9. AI Team Downstream Service Contract

When `AI_SERVICE_URL` is configured (must begin with `http://` or `https://`), `HttpAIPipelineService` sends:

- **Target:** `POST {AI_SERVICE_URL}/query`
- **Headers:**
  - `Content-Type: application/json`
  - `Authorization: Bearer {AI_SERVICE_API_KEY}` *(included only if `AI_SERVICE_API_KEY` is set)*
- **Timeout:** `AI_SERVICE_TIMEOUT_SECONDS` (default `30.0`, valid range `(0, 300]`)
- **Outgoing JSON:** `QueryRequest` serialized with `exclude_none=True` (omits `session_id` and `metadata` when `null`).
- **Expected `2xx` Response JSON:** Valid `QueryResponse` JSON (`success`, `answer`, `language`, `sources`, optional `is_mock`, `error`).
