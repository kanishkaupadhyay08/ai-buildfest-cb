"""Shared pytest fixtures for API testing."""

from __future__ import annotations

from collections.abc import Generator

import pytest
from fastapi.testclient import TestClient

from app.config import Settings, get_settings
from app.main import create_app


@pytest.fixture
def test_settings() -> Settings:
    """Provide deterministic test settings without reading external secrets."""
    return Settings(
        app_name="Regional Language Public Info API (Test)",
        app_version="0.1.0",
        app_env="test",
        debug=False,
        log_level="INFO",
        cors_origins=["http://localhost:3000", "http://localhost:5173"],
        cors_allow_credentials=True,
        default_language="en",
        supported_languages=["en", "hi", "pa", "ta"],
        max_query_length=200,
        enable_feedback=True,
        enable_voice_input=False,
        ai_service_url=None,
        ai_service_api_key=None,
    )


@pytest.fixture
def client(test_settings: Settings) -> Generator[TestClient, None, None]:
    """Provide a FastAPI TestClient bound to test_settings."""
    get_settings.cache_clear()
    app = create_app(settings=test_settings)
    with TestClient(app) as test_client:
        yield test_client
    get_settings.cache_clear()
