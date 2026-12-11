"""Incoming request schemas with validation."""

from __future__ import annotations

import re
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

LANGUAGE_CODE_PATTERN = re.compile(r"^[a-z]{2,3}(-[a-z]{2,4})?$")


class QueryRequest(BaseModel):
    """Request payload for submitting a regional-language public info query."""

    model_config = ConfigDict(
        extra="forbid",
        json_schema_extra={
            "examples": [
                {
                    "query": "How do I apply for a ration card in Punjab?",
                    "language": "pa",
                }
            ]
        },
    )

    query: str = Field(
        ...,
        min_length=1,
        max_length=2000,
        description="User's question in natural language.",
    )
    language: str = Field(
        ...,
        min_length=2,
        max_length=10,
        description="ISO 639-1 / BCP-47 language code (e.g., 'en', 'hi', 'pa').",
    )
    session_id: str | None = Field(
        default=None,
        max_length=128,
        description="Optional client session identifier for conversation continuity.",
    )
    metadata: dict[str, Any] | None = Field(
        default=None,
        description="Optional client context metadata (location/state, channel, etc.).",
    )

    @field_validator("query")
    @classmethod
    def validate_query_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Query must not be empty or whitespace only.")
        return cleaned

    @field_validator("language")
    @classmethod
    def validate_language_code(cls, value: str) -> str:
        cleaned = value.strip().lower()
        if not LANGUAGE_CODE_PATTERN.match(cleaned):
            raise ValueError(
                "Language must be a valid ISO language code such as 'en', 'hi', or 'pa'."
            )
        return cleaned


FeedbackCategory = Literal[
    "accuracy",
    "language_quality",
    "relevance",
    "completeness",
    "other",
]


class FeedbackRequest(BaseModel):
    """Request payload for submitting user feedback on an answer."""

    model_config = ConfigDict(
        extra="forbid",
        json_schema_extra={
            "examples": [
                {
                    "query": "How do I apply for a ration card?",
                    "language": "pa",
                    "rating": 5,
                    "helpful": True,
                    "category": "accuracy",
                    "comment": "Clear and accurate information.",
                }
            ]
        },
    )

    query: str = Field(
        ...,
        min_length=1,
        max_length=2000,
        description="The original query the user submitted.",
    )
    language: str = Field(
        ...,
        min_length=2,
        max_length=10,
        description="Language code associated with the query/answer.",
    )
    rating: int = Field(
        ...,
        ge=1,
        le=5,
        description="User satisfaction rating from 1 (lowest) to 5 (highest).",
    )
    helpful: bool | None = Field(
        default=None,
        description="Optional binary indicator of whether the response was helpful.",
    )
    answer: str | None = Field(
        default=None,
        max_length=5000,
        description="Optional snapshot of the response being rated.",
    )
    query_id: str | None = Field(
        default=None,
        max_length=128,
        description="Optional identifier linking feedback to a specific query response.",
    )
    category: FeedbackCategory | None = Field(
        default=None,
        description="Optional feedback category.",
    )
    comment: str | None = Field(
        default=None,
        max_length=2000,
        description="Optional free-text user feedback.",
    )

    @field_validator("query")
    @classmethod
    def validate_query_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Query must not be empty or whitespace only.")
        return cleaned

    @field_validator("language")
    @classmethod
    def validate_language_code(cls, value: str) -> str:
        cleaned = value.strip().lower()
        if not LANGUAGE_CODE_PATTERN.match(cleaned):
            raise ValueError(
                "Language must be a valid ISO language code such as 'en', 'hi', or 'pa'."
            )
        return cleaned

    @field_validator("comment", "answer")
    @classmethod
    def strip_optional_text(cls, value: str | None) -> str | None:
        if value is None:
            return None
        cleaned = value.strip()
        return cleaned or None
