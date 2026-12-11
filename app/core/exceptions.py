"""Centralized domain exceptions and HTTP exception handlers."""

from __future__ import annotations

from typing import Any

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.core.logging import get_logger, request_id_ctx

logger = get_logger(__name__)


class AppBaseError(Exception):
    """Base application error converted to a structured JSON response."""

    def __init__(
        self,
        message: str,
        *,
        status_code: int = status.HTTP_500_INTERNAL_SERVER_ERROR,
        error_code: str = "INTERNAL_ERROR",
        details: Any = None,
    ) -> None:
        super().__init__(message)
        self.message = message
        self.status_code = status_code
        self.error_code = error_code
        self.details = details


class UnsupportedLanguageError(AppBaseError):
    """Raised when the requested language is not in the configured catalog."""

    def __init__(self, language: str, supported_languages: list[str]) -> None:
        super().__init__(
            message=f"Unsupported language '{language}'.",
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            error_code="UNSUPPORTED_LANGUAGE",
            details={
                "language": language,
                "supported_languages": supported_languages,
            },
        )


class FeatureDisabledError(AppBaseError):
    """Raised when an optional API capability is disabled via configuration."""

    def __init__(self, feature: str) -> None:
        super().__init__(
            message=f"Feature '{feature}' is currently disabled.",
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            error_code="FEATURE_DISABLED",
            details={"feature": feature},
        )


class ServiceUnavailableError(AppBaseError):
    """Raised when a downstream service (e.g. AI pipeline) is unavailable."""

    def __init__(self, message: str = "Downstream AI service is unavailable.") -> None:
        super().__init__(
            message=message,
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            error_code="SERVICE_UNAVAILABLE",
        )


class UpstreamTimeoutError(AppBaseError):
    """Raised when an integrated downstream service times out."""

    def __init__(self, message: str = "Downstream AI service timed out.") -> None:
        super().__init__(
            message=message,
            status_code=status.HTTP_504_GATEWAY_TIMEOUT,
            error_code="UPSTREAM_TIMEOUT",
        )


class UpstreamIntegrationError(AppBaseError):
    """Raised when an integrated downstream service returns an invalid response."""

    def __init__(
        self,
        message: str = "Invalid response received from downstream AI service.",
        details: Any = None,
    ) -> None:
        super().__init__(
            message=message,
            status_code=status.HTTP_502_BAD_GATEWAY,
            error_code="UPSTREAM_INTEGRATION_ERROR",
            details=details,
        )


def build_error_payload(
    *,
    error_code: str,
    message: str,
    details: Any = None,
) -> dict[str, Any]:
    """Build a uniform error envelope matching ErrorResponse."""
    req_id = request_id_ctx.get()
    return {
        "success": False,
        "error": {
            "code": error_code,
            "message": message,
            "details": details,
        },
        "request_id": None if req_id == "-" else req_id,
    }


def _http_code_to_error_code(status_code: int) -> str:
    mapping = {
        400: "BAD_REQUEST",
        401: "UNAUTHORIZED",
        403: "FORBIDDEN",
        404: "NOT_FOUND",
        405: "METHOD_NOT_ALLOWED",
        409: "CONFLICT",
        422: "VALIDATION_ERROR",
        429: "RATE_LIMIT_EXCEEDED",
        502: "BAD_GATEWAY",
        503: "SERVICE_UNAVAILABLE",
        504: "GATEWAY_TIMEOUT",
    }
    return mapping.get(status_code, f"HTTP_{status_code}")


def register_exception_handlers(app: FastAPI) -> None:
    """Attach centralized exception handlers to the FastAPI application."""

    @app.exception_handler(AppBaseError)
    async def handle_app_error(_: Request, exc: AppBaseError) -> JSONResponse:
        logger.warning(
            "Application error [%s] (%s): %s",
            exc.error_code,
            exc.status_code,
            exc.message,
        )
        return JSONResponse(
            status_code=exc.status_code,
            content=build_error_payload(
                error_code=exc.error_code,
                message=exc.message,
                details=exc.details,
            ),
        )

    @app.exception_handler(RequestValidationError)
    async def handle_validation_error(
        _: Request, exc: RequestValidationError
    ) -> JSONResponse:
        formatted_errors = [
            {
                "field": ".".join(str(part) for part in err.get("loc", [])),
                "message": err.get("msg", "Invalid value"),
                "type": err.get("type", "value_error"),
            }
            for err in exc.errors()
        ]
        logger.info("Request validation failed: %s", formatted_errors)
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            content=build_error_payload(
                error_code="VALIDATION_ERROR",
                message="Request validation failed.",
                details=formatted_errors,
            ),
        )

    @app.exception_handler(StarletteHTTPException)
    async def handle_http_exception(
        _: Request, exc: StarletteHTTPException
    ) -> JSONResponse:
        logger.info("HTTP exception (%s): %s", exc.status_code, exc.detail)
        return JSONResponse(
            status_code=exc.status_code,
            content=build_error_payload(
                error_code=_http_code_to_error_code(exc.status_code),
                message=str(exc.detail),
            ),
        )

    @app.exception_handler(Exception)
    async def handle_unexpected_exception(_: Request, exc: Exception) -> JSONResponse:
        logger.exception("Unhandled server exception: %s", exc)
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content=build_error_payload(
                error_code="INTERNAL_SERVER_ERROR",
                message="An unexpected internal error occurred.",
            ),
        )
