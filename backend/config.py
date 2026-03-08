"""
Application configuration module.

Loads settings from environment variables with sensible defaults.
Uses python-dotenv to support .env files for local development.
"""

import os
from dotenv import load_dotenv

# Load .env file if present (no-op in production if env vars are set externally)
load_dotenv()


class Config:
    """Centralized application configuration."""

    # --- Flask ---
    DEBUG = os.getenv("FLASK_DEBUG", "false").lower() in ("true", "1", "yes")
    HOST = os.getenv("FLASK_HOST", "0.0.0.0")
    PORT = int(os.getenv("FLASK_PORT", "8000"))

    # --- CORS ---
    # Comma-separated list of allowed origins; "*" for development only.
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")

    # --- Ollama ---
    OLLAMA_HOST = os.getenv("OLLAMA_HOST", "http://localhost:11434")
    MODEL_NAME = os.getenv("MODEL_NAME", "gemma3")

    # --- Chat ---
    MAX_PROMPT_LENGTH = int(os.getenv("MAX_PROMPT_LENGTH", "4000"))
    SYSTEM_PROMPT = os.getenv(
        "SYSTEM_PROMPT",
        (
            "You are a helpful, friendly AI assistant. "
            "Always be concise and clear in your responses. "
            "If you're unsure about the answer, say \"I don't know\" or \"I'm not sure\"."
        ),
    )
