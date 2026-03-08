"""
Health check route blueprint.

Provides a simple ``GET /health`` endpoint for monitoring.
"""

from flask import Blueprint, jsonify

health_bp = Blueprint("health", __name__)


@health_bp.route("/health", methods=["GET"])
def health_check():
    """Return a simple health status response."""
    return jsonify({"status": "healthy"}), 200
