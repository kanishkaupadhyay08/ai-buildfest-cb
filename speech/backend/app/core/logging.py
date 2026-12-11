"""Structured application logging with request ID correlation."""

from __future__ import annotations

import logging
import sys
from contextvars import ContextVar

request_id_ctx: ContextVar[str] = ContextVar("request_id", default="-")


class RequestIDFilter(logging.Filter):
    """Inject the active request ID into every log record."""

    def filter(self, record: logging.LogRecord) -> bool:
        record.request_id = request_id_ctx.get()
        return True


def setup_logging(log_level: str = "INFO") -> None:
    """Configure root logging cleanly without duplicating handlers."""
    level = getattr(logging, log_level.upper(), logging.INFO)
    formatter = logging.Formatter(
        fmt=(
            "%(asctime)s | %(levelname)-8s | %(name)s | "
            "req=%(request_id)s | %(message)s"
        ),
        datefmt="%Y-%m-%dT%H:%M:%S%z",
    )

    root_logger = logging.getLogger()
    root_logger.setLevel(level)

    # Clear existing handlers on our stream setup so reloads/tests stay clean
    if not any(getattr(h, "_is_app_handler", False) for h in root_logger.handlers):
        handler = logging.StreamHandler(sys.stdout)
        handler._is_app_handler = True  # type: ignore[attr-defined]
        handler.setLevel(level)
        handler.setFormatter(formatter)
        handler.addFilter(RequestIDFilter())
        root_logger.addHandler(handler)
    else:
        for handler in root_logger.handlers:
            if getattr(handler, "_is_app_handler", False):
                handler.setLevel(level)


def get_logger(name: str) -> logging.Logger:
    """Return a module-scoped logger."""
    return logging.getLogger(name)
