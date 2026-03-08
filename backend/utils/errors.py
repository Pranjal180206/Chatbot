"""
Custom error handling utilities.

Defines application-specific exceptions and registers global
error handlers with the Flask application.
"""

import logging

from flask import jsonify

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Custom Exceptions
# ---------------------------------------------------------------------------

class AppError(Exception):
    """Base exception for application errors."""

    def __init__(self, message: str, status_code: int = 500):
        super().__init__(message)
        self.message = message
        self.status_code = status_code


class ValidationError(AppError):
    """Raised when request validation fails."""

    def __init__(self, message: str = "Invalid request data."):
        super().__init__(message, status_code=400)


class ServiceUnavailableError(AppError):
    """Raised when an external service (e.g. Ollama) is unreachable."""

    def __init__(self, message: str = "Service temporarily unavailable."):
        super().__init__(message, status_code=503)


# ---------------------------------------------------------------------------
# Global Error Handler Registration
# ---------------------------------------------------------------------------

def register_error_handlers(app):
    """Attach global error handlers to the Flask application."""

    @app.errorhandler(AppError)
    def handle_app_error(error):
        logger.warning("AppError: %s (status=%d)", error.message, error.status_code)
        return jsonify({"error": error.message}), error.status_code

    @app.errorhandler(404)
    def handle_not_found(_error):
        return jsonify({"error": "Resource not found."}), 404

    @app.errorhandler(405)
    def handle_method_not_allowed(_error):
        return jsonify({"error": "Method not allowed."}), 405

    @app.errorhandler(500)
    def handle_internal_error(_error):
        logger.exception("Unhandled 500 error")
        return jsonify({"error": "An internal server error occurred."}), 500
