"""Integration interface and placeholder for the external AI/RAG pipeline.

This module intentionally contains NO AI, model serving, RAG, embeddings,
or speech processing logic. It defines the contract between the FastAPI API
layer and the AI team's module so integration can happen cleanly via either:
1. Implementing `AIPipelineService` in-process, or
2. Setting `AI_SERVICE_URL` in `.env` to forward requests over HTTP.
"""

from __future__ import annotations

from typing import Protocol, runtime_checkable

import httpx
from fastapi import Depends
from pydantic import ValidationError

from app.config import Settings, get_settings
from app.core.exceptions import (
    ServiceUnavailableError,
    UpstreamIntegrationError,
    UpstreamTimeoutError,
)
from app.core.logging import get_logger
from app.schemas.request import QueryRequest
from app.schemas.response import QueryResponse

logger = get_logger(__name__)

PLACEHOLDER_ANSWER = "Response will be provided by the integrated AI module"


@runtime_checkable
class AIPipelineService(Protocol):
    """Contract that any AI module adapter must satisfy."""

    async def generate_answer(self, request: QueryRequest) -> QueryResponse:
        """Process a validated user query and return a structured response."""
        ...


class PlaceholderAIPipelineService:
    """Default stub returning the agreed placeholder contract until AI is wired."""

    async def generate_answer(self, request: QueryRequest) -> QueryResponse:
        logger.info(
            "Using placeholder AI service for language=%s (query_len=%d)",
            request.language,
            len(request.query),
        )
        return QueryResponse(
            success=True,
            answer=PLACEHOLDER_ANSWER,
            language=request.language,
            sources=[],
            is_mock=True,
            error=None,
        )


class HttpAIPipelineService:
    """HTTP bridge for forwarding queries to the AI team's standalone service."""

    def __init__(
        self,
        base_url: str,
        *,
        api_key: str | None = None,
        timeout_seconds: float = 30.0,
    ) -> None:
        self._endpoint = f"{base_url.rstrip('/')}/query"
        self._api_key = api_key
        self._timeout = timeout_seconds

    async def generate_answer(self, request: QueryRequest) -> QueryResponse:
        headers: dict[str, str] = {"Content-Type": "application/json"}
        if self._api_key:
            headers["Authorization"] = f"Bearer {self._api_key}"

        try:
            async with httpx.AsyncClient(timeout=self._timeout) as client:
                response = await client.post(
                    self._endpoint,
                    json=request.model_dump(exclude_none=True),
                    headers=headers,
                )
        except httpx.TimeoutException as exc:
            logger.error("AI service request timed out after %.1fs", self._timeout)
            raise UpstreamTimeoutError("AI service timed out.") from exc
        except httpx.RequestError as exc:
            logger.error("Failed to reach AI service: %s", exc.__class__.__name__)
            raise ServiceUnavailableError(
                "AI service is currently unreachable."
            ) from exc

        if response.status_code >= 500:
            raise ServiceUnavailableError(
                f"AI service returned server error ({response.status_code})."
            )
        if not response.is_success:
            raise UpstreamIntegrationError(
                f"AI service rejected the request ({response.status_code})."
            )

        try:
            payload = response.json()
            return QueryResponse.model_validate(payload)
        except (ValueError, ValidationError) as exc:
            logger.error("Invalid payload received from AI service: %s", exc)
            raise UpstreamIntegrationError(
                "AI service returned an unexpected response format."
            ) from exc


def get_ai_pipeline_service(
    settings: Settings = Depends(get_settings),
) -> AIPipelineService:
    """FastAPI dependency providing the active AI integration implementation."""
    if settings.is_ai_configured and settings.ai_service_url:
        api_key = (
            settings.ai_service_api_key.get_secret_value()
            if settings.ai_service_api_key
            else None
        )
        return HttpAIPipelineService(
            base_url=settings.ai_service_url,
            api_key=api_key,
            timeout_seconds=settings.ai_service_timeout_seconds,
        )
    return PlaceholderAIPipelineService()
