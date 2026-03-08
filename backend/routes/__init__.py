"""Route blueprint registration."""

from .chat import chat_bp
from .health import health_bp


def register_routes(app):
    """Register all route blueprints with the Flask application."""
    app.register_blueprint(chat_bp)
    app.register_blueprint(health_bp)
