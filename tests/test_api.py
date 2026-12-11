"""API tests covering endpoints, validation, errors, CORS, and AI integration."""

from __future__ import annotations

import httpx
import pytest
from fastapi import status
from fastapi.testclient import TestClient
from pydantic import SecretStr, ValidationError

from app.config import Settings
from app.main import create_app
from app.schemas.request import QueryRequest
from app.schemas.response import QueryResponse, SourceReference
from app.services.ai_pipeline import (
    PLACEHOLDER_ANSWER,
    HttpAIPipelineService,
    get_ai_pipeline_service,
)


def test_root_endpoint(client: TestClient) -> None:
    response = client.get("/")
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["name"] == "Regional Language Public Info API (Test)"
    assert data["version"] == "0.1.0"
    assert data["status"] == "ok"
    assert data["api_prefix"] == "/api/v1"
    assert data["docs_url"] == "/docs"
    assert data["health_url"] == "/health"
    assert "X-Request-ID" in response.headers


def test_health_endpoint(client: TestClient) -> None:
    response = client.get("/health")
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["status"] == "healthy"
    assert data["version"] == "0.1.0"
    assert data["ai_integration_status"] == "placeholder"
    assert "timestamp" in data


def test_config_endpoint_returns_safe_configuration(client: TestClient) -> None:
    response = client.get("/api/v1/config")
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["default_language"] == "en"
    assert data["max_query_length"] == 200
    assert data["features"] == {
        "feedback_enabled": True,
        "voice_input_enabled": False,
        "ai_pipeline_connected": False,
    }
    codes = [item["code"] for item in data["supported_languages"]]
    assert codes == ["en", "hi", "pa", "ta"]
    assert "ai_service_api_key" not in data
    assert "ai_service_url" not in data


def test_query_endpoint_placeholder_contract(client: TestClient) -> None:
    response = client.post(
        "/api/v1/query",
        json={"query": "user question", "language": "pa"},
    )
    assert response.status_code == status.HTTP_200_OK
    assert response.json() == {
        "success": True,
        "answer": PLACEHOLDER_ANSWER,
        "language": "pa",
        "sources": [],
        "is_mock": True,
        "error": None,
    }


def test_health_and_config_in_configured_mode(test_settings: Settings) -> None:
    configured = test_settings.model_copy(
        update={
            "ai_service_url": "https://ai.internal.local",
            "ai_service_api_key": SecretStr("top-secret-key"),
        }
    )
    app = create_app(settings=configured)

    with TestClient(app) as custom_client:
        health = custom_client.get("/health")
        config = custom_client.get("/api/v1/config")

    assert health.status_code == status.HTTP_200_OK
    assert health.json()["ai_integration_status"] == "configured"

    assert config.status_code == status.HTTP_200_OK
    config_data = config.json()
    assert config_data["features"]["ai_pipeline_connected"] is True
    assert "top-secret-key" not in config.text
    assert "ai.internal.local" not in config.text


def test_query_endpoint_configured_mode_forwards_and_returns_live_response(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    captured_request: dict[str, object] = {}

    def handler(request: httpx.Request) -> httpx.Response:
        captured_request["url"] = str(request.url)
        captured_request["auth"] = request.headers.get("Authorization")
        captured_request["body"] = request.content.decode("utf-8")
        return httpx.Response(
            200,
            json={
                "success": True,
                "answer": "Live AI answer for Punjab ration card.",
                "language": "pa",
                "sources": [{"title": "Official Portal", "score": 0.95}],
                "error": None,
            },
        )

    transport = httpx.MockTransport(handler)
    original_async_client = httpx.AsyncClient

    def mock_async_client(*args, **kwargs):
        captured_request["timeout"] = kwargs.get("timeout")
        kwargs["transport"] = transport
        return original_async_client(*args, **kwargs)

    monkeypatch.setattr(httpx, "AsyncClient", mock_async_client)

    configured = test_settings.model_copy(
        update={
            "ai_service_url": "https://ai.internal.local/",
            "ai_service_api_key": SecretStr("live-secret"),
            "ai_service_timeout_seconds": 12.5,
        }
    )
    app = create_app(settings=configured)

    with TestClient(app) as custom_client:
        response = custom_client.post(
            "/api/v1/query",
            json={
                "query": "Ration card steps?",
                "language": "pa",
                "session_id": "sess-42",
                "metadata": {"district": "Amritsar"},
            },
        )

    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["success"] is True
    assert data["is_mock"] is False
    assert data["answer"] == "Live AI answer for Punjab ration card."
    assert data["sources"][0]["title"] == "Official Portal"
    assert captured_request["url"] == "https://ai.internal.local/query"
    assert captured_request["auth"] == "Bearer live-secret"
    assert captured_request["timeout"] == 12.5
    assert '"session_id":"sess-42"' in str(captured_request["body"])


def test_settings_rejects_invalid_ai_service_url_scheme() -> None:
    with pytest.raises(ValidationError):
        Settings(ai_service_url="localhost:9000")


def test_settings_rejects_wildcard_cors_with_credentials() -> None:
    with pytest.raises(ValidationError):
        Settings(cors_origins=["*"], cors_allow_credentials=True)

    safe_wildcard = Settings(cors_origins=["*"], cors_allow_credentials=False)
    assert safe_wildcard.cors_origins == ["*"]


def test_settings_masks_api_key_in_string_representation() -> None:
    configured = Settings(
        ai_service_url="https://ai.internal.local",
        ai_service_api_key=SecretStr("masked-check-token"),
    )
    assert "masked-check-token" not in str(configured)
    assert "masked-check-token" not in repr(configured)


def test_query_endpoint_normalizes_whitespace_and_language(client: TestClient) -> None:
    response = client.post(
        "/api/v1/query",
        json={"query": "  How to apply for pension?  ", "language": " PA "},
    )
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["success"] is True
    assert data["language"] == "pa"


def test_query_endpoint_custom_ai_adapter_integration(test_settings: Settings) -> None:
    class MockAIService:
        async def generate_answer(self, request: QueryRequest) -> QueryResponse:
            return QueryResponse(
                success=True,
                answer=f"Simulated answer for: {request.query}",
                language=request.language,
                sources=[
                    SourceReference(
                        title="Punjab Public Portal",
                        url="https://example.gov.in/scheme",
                        snippet="Eligibility criteria...",
                        score=0.92,
                    )
                ],
                error=None,
            )

    app = create_app(settings=test_settings)
    app.dependency_overrides[get_ai_pipeline_service] = lambda: MockAIService()

    with TestClient(app) as custom_client:
        response = custom_client.post(
            "/api/v1/query",
            json={"query": "Eligibility for scholarship?", "language": "hi"},
        )

    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["success"] is True
    assert data["answer"] == "Simulated answer for: Eligibility for scholarship?"
    assert data["language"] == "hi"
    assert len(data["sources"]) == 1
    assert data["sources"][0]["title"] == "Punjab Public Portal"


@pytest.mark.anyio
async def test_http_ai_pipeline_service_forwards_and_validates(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        assert request.url == httpx.URL("https://ai.internal.local/query")
        assert request.headers["Authorization"] == "Bearer test-secret"
        return httpx.Response(
            200,
            json={
                "success": True,
                "answer": "Integrated response",
                "language": "pa",
                "sources": [{"title": "Official Notice", "score": 0.88}],
                "error": None,
            },
        )

    transport = httpx.MockTransport(handler)
    original_async_client = httpx.AsyncClient

    def mock_async_client(*args, **kwargs):
        kwargs["transport"] = transport
        return original_async_client(*args, **kwargs)

    monkeypatch.setattr(httpx, "AsyncClient", mock_async_client)

    service = HttpAIPipelineService(
        base_url="https://ai.internal.local",
        api_key="test-secret",
    )
    result = await service.generate_answer(
        QueryRequest(query="Ration card process?", language="pa")
    )
    assert result.success is True
    assert result.answer == "Integrated response"
    assert result.sources[0].title == "Official Notice"


def test_http_ai_pipeline_service_handles_unreachable_upstream(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def failing_handler(request: httpx.Request) -> httpx.Response:
        raise httpx.ConnectError("Connection refused", request=request)

    transport = httpx.MockTransport(failing_handler)
    original_async_client = httpx.AsyncClient

    def mock_async_client(*args, **kwargs):
        kwargs["transport"] = transport
        return original_async_client(*args, **kwargs)

    monkeypatch.setattr(httpx, "AsyncClient", mock_async_client)

    configured = test_settings.model_copy(
        update={"ai_service_url": "https://ai.internal.local"}
    )
    app = create_app(settings=configured)

    with TestClient(app) as custom_client:
        response = custom_client.post(
            "/api/v1/query",
            json={"query": "Ration card process?", "language": "pa"},
        )

    assert response.status_code == status.HTTP_503_SERVICE_UNAVAILABLE
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "SERVICE_UNAVAILABLE"


def test_http_ai_pipeline_service_handles_invalid_upstream_payload(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def bad_payload_handler(request: httpx.Request) -> httpx.Response:
        return httpx.Response(200, json={"unexpected": "shape"})

    transport = httpx.MockTransport(bad_payload_handler)
    original_async_client = httpx.AsyncClient

    def mock_async_client(*args, **kwargs):
        kwargs["transport"] = transport
        return original_async_client(*args, **kwargs)

    monkeypatch.setattr(httpx, "AsyncClient", mock_async_client)

    configured = test_settings.model_copy(
        update={"ai_service_url": "https://ai.internal.local"}
    )
    app = create_app(settings=configured)

    with TestClient(app) as custom_client:
        response = custom_client.post(
            "/api/v1/query",
            json={"query": "Ration card process?", "language": "pa"},
        )

    assert response.status_code == status.HTTP_502_BAD_GATEWAY
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "UPSTREAM_INTEGRATION_ERROR"


def test_http_ai_pipeline_service_handles_timeout(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def timeout_handler(request: httpx.Request) -> httpx.Response:
        raise httpx.ReadTimeout("Upstream read timed out", request=request)

    transport = httpx.MockTransport(timeout_handler)
    original_async_client = httpx.AsyncClient

    def mock_async_client(*args, **kwargs):
        kwargs["transport"] = transport
        return original_async_client(*args, **kwargs)

    monkeypatch.setattr(httpx, "AsyncClient", mock_async_client)

    configured = test_settings.model_copy(
        update={"ai_service_url": "https://ai.internal.local"}
    )
    app = create_app(settings=configured)

    with TestClient(app) as custom_client:
        response = custom_client.post(
            "/api/v1/query",
            json={"query": "Ration card process?", "language": "pa"},
        )

    assert response.status_code == status.HTTP_504_GATEWAY_TIMEOUT
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "UPSTREAM_TIMEOUT"


@pytest.mark.parametrize(
    ("upstream_status", "expected_status", "expected_code"),
    [
        (500, status.HTTP_503_SERVICE_UNAVAILABLE, "SERVICE_UNAVAILABLE"),
        (503, status.HTTP_503_SERVICE_UNAVAILABLE, "SERVICE_UNAVAILABLE"),
        (400, status.HTTP_502_BAD_GATEWAY, "UPSTREAM_INTEGRATION_ERROR"),
        (422, status.HTTP_502_BAD_GATEWAY, "UPSTREAM_INTEGRATION_ERROR"),
    ],
)
def test_http_ai_pipeline_service_maps_upstream_http_errors(
    test_settings: Settings,
    monkeypatch: pytest.MonkeyPatch,
    upstream_status: int,
    expected_status: int,
    expected_code: str,
) -> None:
    def error_handler(request: httpx.Request) -> httpx.Response:
        return httpx.Response(upstream_status, json={"detail": "upstream error"})

    transport = httpx.MockTransport(error_handler)
    original_async_client = httpx.AsyncClient

    def mock_async_client(*args, **kwargs):
        kwargs["transport"] = transport
        return original_async_client(*args, **kwargs)

    monkeypatch.setattr(httpx, "AsyncClient", mock_async_client)

    configured = test_settings.model_copy(
        update={"ai_service_url": "https://ai.internal.local"}
    )
    app = create_app(settings=configured)

    with TestClient(app) as custom_client:
        response = custom_client.post(
            "/api/v1/query",
            json={"query": "Ration card process?", "language": "pa"},
        )

    assert response.status_code == expected_status
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == expected_code


def test_malformed_json_returns_422(client: TestClient) -> None:
    response = client.post(
        "/api/v1/query",
        content="{not-valid-json",
        headers={"Content-Type": "application/json"},
    )
    assert response.status_code == status.HTTP_422_UNPROCESSABLE_CONTENT
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "VALIDATION_ERROR"


def test_feedback_endpoint_success(client: TestClient) -> None:
    response = client.post(
        "/api/v1/feedback",
        json={
            "query": "How do I renew my ration card?",
            "language": "pa",
            "rating": 5,
            "helpful": True,
            "category": "accuracy",
            "comment": "Very helpful!",
        },
    )
    assert response.status_code == status.HTTP_202_ACCEPTED
    data = response.json()
    assert data["success"] is True
    assert data["persisted"] is False
    assert data["message"] == "Feedback acknowledged (not persisted to storage)."
    assert "recorded" not in data["message"].lower()
    assert "saved" not in data["message"].lower()
    assert data["feedback_id"]
    assert data["received_at"]
    assert data["error"] is None


def test_feedback_openapi_contract_reflects_non_persistent_202(
    client: TestClient,
) -> None:
    schema = client.get("/openapi.json").json()
    feedback_post = schema["paths"]["/api/v1/feedback"]["post"]
    assert "202" in feedback_post["responses"]
    assert "201" not in feedback_post["responses"]
    assert "not stored" in feedback_post["description"].lower()
    feedback_props = schema["components"]["schemas"]["FeedbackResponse"]["properties"]
    assert feedback_props["persisted"]["default"] is False


def test_feedback_endpoint_when_disabled(test_settings: Settings) -> None:
    disabled_settings = test_settings.model_copy(update={"enable_feedback": False})
    app = create_app(settings=disabled_settings)

    with TestClient(app) as custom_client:
        response = custom_client.post(
            "/api/v1/feedback",
            json={"query": "Test", "language": "en", "rating": 4},
        )

    assert response.status_code == status.HTTP_503_SERVICE_UNAVAILABLE
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "FEATURE_DISABLED"


@pytest.mark.parametrize(
    "payload",
    [
        {},
        {"query": "Where is the clinic?"},
        {"language": "pa"},
        {"query": "   ", "language": "pa"},
        {"query": "Valid query", "language": "123"},
        {"query": "Valid query", "language": "pa", "unexpected": "field"},
    ],
)
def test_query_invalid_and_missing_fields(
    client: TestClient, payload: dict[str, object]
) -> None:
    response = client.post("/api/v1/query", json=payload)
    assert response.status_code == status.HTTP_422_UNPROCESSABLE_CONTENT
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "VALIDATION_ERROR"
    assert isinstance(data["error"]["details"], list)


def test_query_unsupported_language(client: TestClient) -> None:
    response = client.post(
        "/api/v1/query",
        json={"query": "Public scheme info", "language": "fr"},
    )
    assert response.status_code == status.HTTP_422_UNPROCESSABLE_CONTENT
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "UNSUPPORTED_LANGUAGE"
    assert data["error"]["details"]["language"] == "fr"


def test_query_exceeds_max_length(client: TestClient) -> None:
    response = client.post(
        "/api/v1/query",
        json={"query": "a" * 201, "language": "en"},
    )
    assert response.status_code == status.HTTP_422_UNPROCESSABLE_CONTENT
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "QUERY_TOO_LONG"


@pytest.mark.parametrize(
    "payload",
    [
        {},
        {"query": "Test", "language": "en"},
        {"query": "Test", "language": "en", "rating": 0},
        {"query": "Test", "language": "en", "rating": 6},
        {"query": "   ", "language": "en", "rating": 3},
        {"query": "Test", "language": "fr", "rating": 3},
        {"query": "Test", "language": "en", "rating": 4, "category": "invalid"},
        {"query": "Test", "language": "en", "rating": 4, "extra_field": "bad"},
    ],
)
def test_feedback_validation_errors(
    client: TestClient, payload: dict[str, object]
) -> None:
    response = client.post("/api/v1/feedback", json=payload)
    assert response.status_code == status.HTTP_422_UNPROCESSABLE_CONTENT
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] in {"VALIDATION_ERROR", "UNSUPPORTED_LANGUAGE"}


def test_not_found_error_handling(client: TestClient) -> None:
    response = client.get("/api/v1/nonexistent")
    assert response.status_code == status.HTTP_404_NOT_FOUND
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "NOT_FOUND"
    assert data["request_id"]


def test_unhandled_exception_returns_clean_500(test_settings: Settings) -> None:
    app = create_app(settings=test_settings)

    @app.get("/boom")
    async def boom() -> None:
        raise RuntimeError("sensitive internal detail")

    with TestClient(app, raise_server_exceptions=False) as error_client:
        response = error_client.get("/boom")

    assert response.status_code == status.HTTP_500_INTERNAL_SERVER_ERROR
    data = response.json()
    assert data["success"] is False
    assert data["error"]["code"] == "INTERNAL_SERVER_ERROR"
    assert "sensitive internal detail" not in response.text


def test_cors_allows_configured_origin_and_blocks_unknown(
    client: TestClient,
) -> None:
    preflight = client.options(
        "/api/v1/query",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "POST",
        },
    )
    assert preflight.status_code == status.HTTP_200_OK
    assert (
        preflight.headers.get("access-control-allow-origin") == "http://localhost:3000"
    )

    allowed_get = client.get(
        "/health",
        headers={"Origin": "http://localhost:5173"},
    )
    assert allowed_get.status_code == status.HTTP_200_OK
    assert (
        allowed_get.headers.get("access-control-allow-origin")
        == "http://localhost:5173"
    )

    blocked_get = client.get(
        "/health",
        headers={"Origin": "https://untrusted.example.com"},
    )
    assert blocked_get.status_code == status.HTTP_200_OK
    assert "access-control-allow-origin" not in blocked_get.headers


def test_openapi_and_docs_available(client: TestClient) -> None:
    schema_response = client.get("/openapi.json")
    assert schema_response.status_code == status.HTTP_200_OK
    paths = schema_response.json()["paths"]
    assert "/" in paths
    assert "/health" in paths
    assert "/api/v1/query" in paths
    assert "/api/v1/feedback" in paths
    assert "/api/v1/config" in paths

    docs_response = client.get("/docs")
    assert docs_response.status_code == status.HTTP_200_OK
