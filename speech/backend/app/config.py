"""Environment-based application configuration."""

from __future__ import annotations

import os
from functools import lru_cache
from typing import Literal

from dotenv import load_dotenv
from pydantic import BaseModel, Field, SecretStr, field_validator, model_validator

# Load .env once on module import; OS environment variables still take precedence.
load_dotenv(override=False)

LANGUAGE_CATALOG: dict[str, dict[str, str]] = {
    "en": {"name": "English", "native_name": "English"},
    "hi": {"name": "Hindi", "native_name": "हिन्दी"},
    "pa": {"name": "Punjabi", "native_name": "ਪੰਜਾਬੀ"},
    "bn": {"name": "Bengali", "native_name": "বাংলা"},
    "ta": {"name": "Tamil", "native_name": "தமிழ்"},
    "te": {"name": "Telugu", "native_name": "తెలుగు"},
    "mr": {"name": "Marathi", "native_name": "मराठी"},
    "gu": {"name": "Gujarati", "native_name": "ગુજરાતી"},
    "kn": {"name": "Kannada", "native_name": "ಕನ್ನಡ"},
    "ml": {"name": "Malayalam", "native_name": "മലയാളം"},
    "or": {"name": "Odia", "native_name": "ଓଡ଼ିଆ"},
    "ur": {"name": "Urdu", "native_name": "اردو"},
    "as": {"name": "Assamese", "native_name": "অসমীয়া"},
}


def _parse_bool(value: str | None, default: bool) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


def _parse_csv(value: str | None, default: list[str]) -> list[str]:
    if value is None or not value.strip():
        return default
    return [item.strip() for item in value.split(",") if item.strip()]


class Settings(BaseModel):
    """Validated runtime configuration loaded from environment variables."""

    app_name: str = Field(default="Regional Language Public Info API")
    app_version: str = Field(default="0.1.0")
    app_env: Literal["development", "staging", "production", "test"] = Field(
        default="development"
    )
    debug: bool = Field(default=False)
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"] = Field(
        default="INFO"
    )
    api_v1_prefix: str = Field(default="/api/v1")

    host: str = Field(default="0.0.0.0")
    port: int = Field(default=8000, ge=1, le=65535)

    cors_origins: list[str] = Field(
        default_factory=lambda: ["http://localhost:3000", "http://localhost:5173"]
    )
    cors_allow_credentials: bool = Field(default=True)

    default_language: str = Field(default="en")
    supported_languages: list[str] = Field(
        default_factory=lambda: [
            "en",
            "hi",
            "pa",
            "bn",
            "ta",
            "te",
            "mr",
            "gu",
            "kn",
            "ml",
            "or",
            "ur",
            "as",
        ]
    )
    max_query_length: int = Field(default=1000, ge=10, le=10000)

    enable_feedback: bool = Field(default=True)
    enable_voice_input: bool = Field(default=False)

    # Integration settings for the external/upcoming AI module (never hardcoded)
    ai_service_url: str | None = Field(default=None)
    ai_service_api_key: SecretStr | None = Field(default=None)
    ai_service_timeout_seconds: float = Field(default=30.0, gt=0.0, le=300.0)

    @field_validator("api_v1_prefix")
    @classmethod
    def normalize_prefix(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned.startswith("/"):
            cleaned = f"/{cleaned}"
        return cleaned.rstrip("/") or "/api/v1"

    @field_validator("default_language")
    @classmethod
    def normalize_default_language(cls, value: str) -> str:
        return value.strip().lower()

    @field_validator("supported_languages")
    @classmethod
    def normalize_supported_languages(cls, value: list[str]) -> list[str]:
        normalized = [lang.strip().lower() for lang in value if lang.strip()]
        if not normalized:
            raise ValueError(
                "SUPPORTED_LANGUAGES must contain at least one language code."
            )
        return list(dict.fromkeys(normalized))

    @field_validator("ai_service_url")
    @classmethod
    def normalize_ai_url(cls, value: str | None) -> str | None:
        if value is None or not value.strip():
            return None
        cleaned = value.strip().rstrip("/")
        if not cleaned.startswith(("http://", "https://")):
            raise ValueError("AI_SERVICE_URL must start with 'http://' or 'https://'.")
        return cleaned

    @model_validator(mode="after")
    def validate_cross_fields(self) -> Settings:
        if self.default_language not in self.supported_languages:
            raise ValueError(
                f"DEFAULT_LANGUAGE '{self.default_language}' must be in "
                "SUPPORTED_LANGUAGES."
            )
        if self.cors_allow_credentials and "*" in self.cors_origins:
            raise ValueError(
                "CORS_ORIGINS cannot contain '*' when CORS_ALLOW_CREDENTIALS is true."
            )
        return self

    @property
    def is_ai_configured(self) -> bool:
        """Whether an external AI module endpoint has been configured."""
        return bool(self.ai_service_url)

    @classmethod
    def from_env(cls) -> Settings:
        """Build Settings from current process environment variables."""
        raw_api_key = os.getenv("AI_SERVICE_API_KEY", "").strip()
        return cls(
            app_name=os.getenv("APP_NAME", "Regional Language Public Info API"),
            app_version=os.getenv("APP_VERSION", "0.1.0"),
            app_env=os.getenv("APP_ENV", "development").strip().lower(),  # type: ignore[arg-type]
            debug=_parse_bool(os.getenv("DEBUG"), False),
            log_level=os.getenv("LOG_LEVEL", "INFO").strip().upper(),  # type: ignore[arg-type]
            api_v1_prefix=os.getenv("API_V1_PREFIX", "/api/v1"),
            host=os.getenv("HOST", "0.0.0.0"),
            port=int(os.getenv("PORT", "8000")),
            cors_origins=_parse_csv(
                os.getenv("CORS_ORIGINS"),
                ["http://localhost:3000", "http://localhost:5173"],
            ),
            cors_allow_credentials=_parse_bool(
                os.getenv("CORS_ALLOW_CREDENTIALS"), True
            ),
            default_language=os.getenv("DEFAULT_LANGUAGE", "en"),
            supported_languages=_parse_csv(
                os.getenv("SUPPORTED_LANGUAGES"),
                [
                    "en",
                    "hi",
                    "pa",
                    "bn",
                    "ta",
                    "te",
                    "mr",
                    "gu",
                    "kn",
                    "ml",
                    "or",
                    "ur",
                    "as",
                ],
            ),
            max_query_length=int(os.getenv("MAX_QUERY_LENGTH", "1000")),
            enable_feedback=_parse_bool(os.getenv("ENABLE_FEEDBACK"), True),
            enable_voice_input=_parse_bool(os.getenv("ENABLE_VOICE_INPUT"), False),
            ai_service_url=os.getenv("AI_SERVICE_URL") or None,
            ai_service_api_key=SecretStr(raw_api_key) if raw_api_key else None,
            ai_service_timeout_seconds=float(
                os.getenv("AI_SERVICE_TIMEOUT_SECONDS", "30.0")
            ),
        )


@lru_cache
def get_settings() -> Settings:
    """Return cached Settings instance (clear cache in tests after env overrides)."""
    return Settings.from_env()
