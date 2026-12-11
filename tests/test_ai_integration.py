"""Integration tests for configured external AI service communication."""

from __future__ import annotations

import json
import logging
from collections.abc import Callable

import httpx
import pytest
from fastapi import status
from fastapi.testclient import TestClient
from pydantic import SecretStr

from app.config import Settings
from app.main import create_app

TEST_API_KEY = "super-secret-ai-key-999"
TEST_AI_URL = "https://mock-ai.internal.local"


def _build_configured_client(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
    handler: Callable[[httpx.Request], httpx.Response],
    *,
    api_key: str | None = TEST_API_KEY,
    timeout_seconds: float = 15.0,
) -> TestClient:
    """Create a TestClient wired to a mocked external AI HTTP transport."""
    transport = httpx.MockTransport(handler)
    original_async_client = httpx.AsyncClient

    def mock_async_client(*args, **kwargs):
        kwargs["transport"] = transport
        return original_async_client(*args, **kwargs)

    monkeypatch.setattr(httpx, "AsyncClient", mock_async_client)

    configured_settings = test_settings.model_copy(
        update={
            "ai_service_url": TEST_AI_URL,
            "ai_service_api_key": SecretStr(api_key) if api_key else None,
            "ai_service_timeout_seconds": timeout_seconds,
        }
    )
    app = create_app(settings=configured_settings)
    return TestClient(app)


def test_ai_integration_successful_request_and_response_mapping(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    observed_request: dict[str, object] = {}

    def handler(request: httpx.Request) -> httpx.Response:
        observed_request["method"] = request.method
        observed_request["url"] = str(request.url)
        observed_request["auth"] = request.headers.get("Authorization")
        observed_request["content_type"] = request.headers.get("Content-Type")
        observed_request["body"] = json.loads(request.content.decode("utf-8"))
        return httpx.Response(
            200,
            json={
                "success": True,
                "answer": "Apply at your nearest Sewa Kendra with Aadhaar.",
                "language": "pa",
                "sources": [
                    {
                        "title": "Punjab Ration Card Portal",
                        "url": "https://nfsa.gov.in/example",
                        "snippet": "Submit residential proof and Aadhaar.",
                        "score": 0.94,
                        "document_id": "doc-42",
                    }
                ],
                "error": None,
            },
        )

    with _build_configured_client(test_settings, monkeypatch, handler) as client:
        response = client.post(
            "/api/v1/query",
            json={
                "query": "  How to apply for a ration card?  ",
                "language": "PA",
                "session_id": "sess-101",
                "metadata": {"district": "Ludhiana"},
            },
        )

    assert response.status_code == status.HTTP_200_OK
    assert "X-Request-ID" in response.headers
    assert observed_request == {
        "method": "POST",
        "url": f"{TEST_AI_URL}/query",
        "auth": f"Bearer {TEST_API_KEY}",
        "content_type": "application/json",
        "body": {
            "query": "How to apply for a ration card?",
            "language": "pa",
            "session_id": "sess-101",
            "metadata": {"district": "Ludhiana"},
        },
    }
    assert response.json() == {
        "success": True,
        "answer": "Apply at your nearest Sewa Kendra with Aadhaar.",
        "language": "pa",
        "sources": [
            {
                "title": "Punjab Ration Card Portal",
                "url": "https://nfsa.gov.in/example",
                "snippet": "Submit residential proof and Aadhaar.",
                "score": 0.94,
                "document_id": "doc-42",
            }
        ],
        "is_mock": False,
        "error": None,
    }


def test_ai_integration_maps_structured_upstream_error_payload(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        return httpx.Response(
            200,
            json={
                "success": False,
                "answer": None,
                "language": "hi",
                "sources": [],
                "error": {
                    "code": "NO_RELEVANT_DOCUMENTS",
                    "message": "No matching public scheme documents found.",
                    "details": None,
                },
            },
        )

    with _build_configured_client(test_settings, monkeypatch, handler) as client:
        response = client.post(
            "/api/v1/query",
            json={"query": "Unknown scheme query", "language": "hi"},
        )

    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["success"] is False
    assert data["is_mock"] is False
    assert data["answer"] is None
    assert data["language"] == "hi"
    assert data["error"]["code"] == "NO_RELEVANT_DOCUMENTS"


@pytest.mark.parametrize(
    "timeout_exc",
    [
        httpx.ReadTimeout("Read timed out"),
        httpx.ConnectTimeout("Connect timed out"),
    ],
)
def test_ai_integration_timeout_returns_504(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
    timeout_exc: httpx.TimeoutException,
) -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        raise timeout_exc

    with _build_configured_client(test_settings, monkeypatch, handler) as client:
        response = client.post(
            "/api/v1/query",
            json={"query": "Pension scheme eligibility?", "language": "en"},
        )

    assert response.status_code == status.HTTP_504_GATEWAY_TIMEOUT
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "UPSTREAM_TIMEOUT"
    assert "X-Request-ID" in response.headers


def test_ai_integration_connection_error_returns_503(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        raise httpx.ConnectError("Connection refused", request=request)

    with _build_configured_client(test_settings, monkeypatch, handler) as client:
        response = client.post(
            "/api/v1/query",
            json={"query": "Pension scheme eligibility?", "language": "en"},
        )

    assert response.status_code == status.HTTP_503_SERVICE_UNAVAILABLE
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "SERVICE_UNAVAILABLE"


def test_ai_integration_invalid_upstream_json_returns_502(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        return httpx.Response(
            200,
            text="<html>not json</html>",
            headers={"Content-Type": "application/json"},
        )

    with _build_configured_client(test_settings, monkeypatch, handler) as client:
        response = client.post(
            "/api/v1/query",
            json={"query": "Pension scheme eligibility?", "language": "en"},
        )

    assert response.status_code == status.HTTP_502_BAD_GATEWAY
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "UPSTREAM_INTEGRATION_ERROR"


@pytest.mark.parametrize(
    "incomplete_payload",
    [
        {"success": True, "answer": "Missing language field"},
        {"answer": "Missing success field", "language": "en"},
        {"success": True, "language": "en", "sources": [{"score": 2.5}]},
    ],
)
def test_ai_integration_missing_required_fields_returns_502(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
    incomplete_payload: dict[str, object],
) -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        return httpx.Response(200, json=incomplete_payload)

    with _build_configured_client(test_settings, monkeypatch, handler) as client:
        response = client.post(
            "/api/v1/query",
            json={"query": "Pension scheme eligibility?", "language": "en"},
        )

    assert response.status_code == status.HTTP_502_BAD_GATEWAY
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "UPSTREAM_INTEGRATION_ERROR"


def test_ai_integration_upstream_500_returns_503_without_leaking_body(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        return httpx.Response(
            500,
            json={"detail": "Internal GPU OOM traceback"},
        )

    with _build_configured_client(test_settings, monkeypatch, handler) as client:
        response = client.post(
            "/api/v1/query",
            json={"query": "Pension scheme eligibility?", "language": "en"},
        )

    assert response.status_code == status.HTTP_503_SERVICE_UNAVAILABLE
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "SERVICE_UNAVAILABLE"
    assert "GPU OOM" not in response.text


def test_ai_integration_api_key_never_exposed_in_logs_or_responses(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
    caplog: pytest.LogCaptureFixture,
) -> None:
    call_count = 0

    def handler(request: httpx.Request) -> httpx.Response:
        nonlocal call_count
        call_count += 1
        if call_count == 1:
            return httpx.Response(
                200,
                json={
                    "success": True,
                    "answer": "Valid answer",
                    "language": "en",
                    "sources": [],
                    "error": None,
                },
            )
        if call_count == 2:
            raise httpx.ReadTimeout("Timed out")
        if call_count == 3:
            raise httpx.ConnectError("Connection error", request=request)
        if call_count == 4:
            return httpx.Response(500, text="Upstream failure")
        return httpx.Response(200, text="invalid-json")

    caplog.set_level(logging.DEBUG)

    with _build_configured_client(test_settings, monkeypatch, handler) as client:
        responses = [
            client.get("/health"),
            client.get("/api/v1/config"),
            client.post("/api/v1/query", json={"query": "Q1", "language": "en"}),
            client.post("/api/v1/query", json={"query": "Q2", "language": "en"}),
            client.post("/api/v1/query", json={"query": "Q3", "language": "en"}),
            client.post("/api/v1/query", json={"query": "Q4", "language": "en"}),
            client.post("/api/v1/query", json={"query": "Q5", "language": "en"}),
        ]

    for resp in responses:
        assert TEST_API_KEY not in resp.text
        assert TEST_API_KEY not in json.dumps(dict(resp.headers))

    assert TEST_API_KEY not in caplog.text
