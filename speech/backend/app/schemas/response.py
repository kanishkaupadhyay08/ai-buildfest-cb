"""Outgoing response schemas for all API endpoints."""

from __future__ import annotations

from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict, Field


class ErrorDetail(BaseModel):
    """Structured error information returned inside error responses."""

    code: str = Field(..., description="Machine-readable error identifier.")
    message: str = Field(..., description="Human-readable error summary.")
    details: Any = Field(default=None, description="Optional field or context details.")


class ErrorResponse(BaseModel):
    """Uniform error envelope returned by centralized exception handlers."""

    success: bool = Field(default=False)
    error: ErrorDetail
    request_id: str | None = Field(
        default=None,
        description="Correlation ID for tracing this request in server logs.",
    )


class SourceReference(BaseModel):
    """Reference document/citation returned by the AI/RAG pipeline."""

    model_config = ConfigDict(extra="allow")

    title: str | None = Field(
        default=None, description="Source document or scheme title."
    )
    url: str | None = Field(
        default=None, description="Official public information URL."
    )
    snippet: str | None = Field(
        default=None, description="Relevant excerpt from the source."
    )
    score: float | None = Field(
        default=None,
        ge=0.0,
        le=1.0,
        description="Optional relevance score in [0, 1].",
    )


class QueryResponse(BaseModel):
    """Structured response contract for POST /api/v1/query."""

    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "success": True,
                    "answer": "Response will be provided by the integrated AI module",
                    "language": "pa",
                    "sources": [],
                    "is_mock": True,
                    "error": None,
                }
            ]
        }
    )

    success: bool = Field(
        ..., description="Whether the query was processed successfully."
    )
    answer: str | None = Field(
        default=None,
        description="Generated answer in the requested language.",
    )
    language: str = Field(..., description="Language code of the returned answer.")
    sources: list[SourceReference] = Field(
        default_factory=list,
        description="Supporting public information references.",
    )
    is_mock: bool = Field(
        default=False,
        description=(
            "True when returned by the placeholder stub rather than a live AI module."
        ),
    )
    error: ErrorDetail | str | None = Field(
        default=None,
        description="Error information when success is false; null otherwise.",
    )


class FeedbackResponse(BaseModel):
    """Response returned after validating and acknowledging user feedback."""

    success: bool = Field(default=True)
    feedback_id: str = Field(
        ..., description="Unique identifier assigned to this feedback submission."
    )
    persisted: bool = Field(
        default=False,
        description=(
            "Whether feedback was saved to persistent storage "
            "(false until storage is configured)."
        ),
    )
    message: str = Field(default="Feedback acknowledged (not persisted to storage).")
    received_at: datetime = Field(
        ..., description="UTC timestamp when feedback was received."
    )
    error: ErrorDetail | str | None = Field(default=None)


class HealthResponse(BaseModel):
    """Service health status response."""

    status: str = Field(..., description="Overall service health ('healthy').")
    service: str = Field(..., description="Application name.")
    version: str = Field(..., description="Application semantic version.")
    timestamp: datetime = Field(..., description="Current UTC timestamp.")
    ai_integration_status: str = Field(
        ...,
        description="AI module integration mode ('placeholder' or 'configured').",
    )


class APIRootResponse(BaseModel):
    """Basic API discovery payload returned by GET /."""

    name: str
    version: str
    status: str
    environment: str
    api_prefix: str
    docs_url: str
    health_url: str


class LanguageInfo(BaseModel):
    """Supported language metadata for frontend selectors."""

    code: str
    name: str
    native_name: str


class FeaturesConfig(BaseModel):
    """Safe frontend feature flags."""

    feedback_enabled: bool
    voice_input_enabled: bool
    ai_pipeline_connected: bool


class ConfigResponse(BaseModel):
    """Safe public configuration exposed to the frontend."""

    app_name: str
    version: str
    default_language: str
    supported_languages: list[LanguageInfo]
    max_query_length: int
    features: FeaturesConfig
