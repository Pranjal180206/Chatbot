"""
AI Chatbot Backend — Application Entry Point.

Uses the factory pattern to create and configure the Flask application.
"""

import logging

from flask import Flask
from flask_cors import CORS

from config import Config
from routes import register_routes
from utils.errors import register_error_handlers
from utils.logger import setup_logging

logger = logging.getLogger(__name__)


def create_app() -> Flask:
    """
    Application factory.

    Creates a configured Flask instance with CORS, routes, error handlers,
    and logging initialized.
    """
    setup_logging(log_level="DEBUG" if Config.DEBUG else "INFO")

    app = Flask(__name__)

    # --- CORS ---
    CORS(app, origins=Config.CORS_ORIGINS)

    # --- Routes ---
    register_routes(app)

    # --- Error Handlers ---
    register_error_handlers(app)

    logger.info(
        "Application initialized (model=%s, debug=%s)",
        Config.MODEL_NAME,
        Config.DEBUG,
    )
    return app


# --- Main Entry Point ---
if __name__ == "__main__":
    application = create_app()
    application.run(
        host=Config.HOST,
        port=Config.PORT,
        debug=Config.DEBUG,
    )