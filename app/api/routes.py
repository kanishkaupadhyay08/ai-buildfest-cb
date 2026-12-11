"""HTTP route definitions for system endpoints and versioned v1 APIs."""

from __future__ import annotations

from datetime import UTC, datetime
from uuid import uuid4

from fastapi import APIRouter, Depends, status

from app.config import LANGUAGE_CATALOG, Settings, get_settings
from app.core.exceptions import (
    AppBaseError,
    FeatureDisabledError,
    UnsupportedLanguageError,
)
from app.core.logging import get_logger
from app.schemas.request import FeedbackRequest, QueryRequest
from app.schemas.response import (
    APIRootResponse,
    ConfigResponse,
    ErrorResponse,
    FeaturesConfig,
    FeedbackResponse,
    HealthResponse,
    LanguageInfo,
    QueryResponse,
)
from app.services.ai_pipeline import AIPipelineService, get_ai_pipeline_service

logger = get_logger(__name__)

root_router = APIRouter(tags=["System"])
v1_router = APIRouter(tags=["Public Information API v1"])


def _validate_supported_language(language: str, settings: Settings) -> None:
    if language not in settings.supported_languages:
        raise UnsupportedLanguageError(language, settings.supported_languages)


@root_router.get(
    "/",
    response_model=APIRootResponse,
    summary="API information",
    description="Returns basic service metadata and discovery links.",
)
async def get_api_info(
    settings: Settings = Depends(get_settings),
) -> APIRootResponse:
    return APIRootResponse(
        name=settings.app_name,
        version=settings.app_version,
        status="ok",
        environment=settings.app_env,
        api_prefix=settings.api_v1_prefix,
        docs_url="/docs",
        health_url="/health",
    )


@root_router.get(
    "/health",
    response_model=HealthResponse,
    summary="Health check",
    description="Checks whether the backend API service is running.",
)
async def health_check(
    settings: Settings = Depends(get_settings),
) -> HealthResponse:
    return HealthResponse(
        status="healthy",
        service=settings.app_name,
        version=settings.app_version,
        timestamp=datetime.now(UTC),
        ai_integration_status=(
            "configured" if settings.is_ai_configured else "placeholder"
        ),
    )


@v1_router.post(
    "/query",
    response_model=QueryResponse,
    status_code=status.HTTP_200_OK,
    summary="Submit a regional-language query",
    description=(
        "Validates the user's question and language code, then delegates answer "
        "generation to the integrated AI module (currently a placeholder)."
    ),
    responses={
        422: {"model": ErrorResponse, "description": "Validation or language error"},
        502: {"model": ErrorResponse, "description": "Upstream AI integration error"},
        503: {"model": ErrorResponse, "description": "AI service unavailable"},
        504: {"model": ErrorResponse, "description": "AI service timed out"},
    },
)
async def submit_query(
    payload: QueryRequest,
    settings: Settings = Depends(get_settings),
    ai_service: AIPipelineService = Depends(get_ai_pipeline_service),
) -> QueryResponse:
    _validate_supported_language(payload.language, settings)

    if len(payload.query) > settings.max_query_length:
        raise AppBaseError(
            message=(
                f"Query exceeds maximum allowed length of "
                f"{settings.max_query_length} characters."
            ),
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            error_code="QUERY_TOO_LONG",
            details={
                "max_length": settings.max_query_length,
                "actual_length": len(payload.query),
            },
        )

    return await ai_service.generate_answer(payload)


@v1_router.post(
    "/feedback",
    response_model=FeedbackResponse,
    status_code=status.HTTP_202_ACCEPTED,
    summary="Submit user feedback",
    description=(
        "Validates and acknowledges user feedback. Feedback is currently not "
        "stored in any database or file storage."
    ),
    responses={
        422: {"model": ErrorResponse, "description": "Validation or language error"},
        503: {"model": ErrorResponse, "description": "Feedback feature disabled"},
    },
)
async def submit_feedback(
    payload: FeedbackRequest,
    settings: Settings = Depends(get_settings),
) -> FeedbackResponse:
    if not settings.enable_feedback:
        raise FeatureDisabledError("feedback")

    _validate_supported_language(payload.language, settings)

    feedback_id = str(uuid4())
    received_at = datetime.now(UTC)
    logger.info(
        "Feedback acknowledged (not stored) id=%s language=%s rating=%d category=%s",
        feedback_id,
        payload.language,
        payload.rating,
        payload.category or "unspecified",
    )

    return FeedbackResponse(
        success=True,
        feedback_id=feedback_id,
        persisted=False,
        message="Feedback acknowledged (not persisted to storage).",
        received_at=received_at,
        error=None,
    )


@v1_router.get(
    "/config",
    response_model=ConfigResponse,
    status_code=status.HTTP_200_OK,
    summary="Get safe frontend configuration",
    description=(
        "Returns non-sensitive runtime configuration such as supported languages, "
        "input limits, and public feature flags."
    ),
)
async def get_frontend_config(
    settings: Settings = Depends(get_settings),
) -> ConfigResponse:
    languages = [
        LanguageInfo(
            code=code,
            name=LANGUAGE_CATALOG.get(code, {}).get("name", code.upper()),
            native_name=LANGUAGE_CATALOG.get(code, {}).get("native_name", code.upper()),
        )
        for code in settings.supported_languages
    ]

    return ConfigResponse(
        app_name=settings.app_name,
        version=settings.app_version,
        default_language=settings.default_language,
        supported_languages=languages,
        max_query_length=settings.max_query_length,
        features=FeaturesConfig(
            feedback_enabled=settings.enable_feedback,
            voice_input_enabled=settings.enable_voice_input,
            ai_pipeline_connected=settings.is_ai_configured,
        ),
    )
