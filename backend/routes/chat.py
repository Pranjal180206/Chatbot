"""
Chat route blueprint.

Handles the ``POST /chat`` endpoint for streaming AI responses.
"""

import logging

from flask import Blueprint, Response, request

from config import Config
from services.ollama_service import ollama_service
from utils.errors import ValidationError

logger = logging.getLogger(__name__)

chat_bp = Blueprint("chat", __name__)


@chat_bp.route("/chat", methods=["POST"])
def chat():
    """
    Stream an AI response for the given user prompt.

    Expects JSON body: ``{"prompt": "user message"}``
    Returns: SSE stream (``text/event-stream``).
    """
    data = request.get_json(silent=True)
    if not data:
        raise ValidationError("Request body must be valid JSON.")

    prompt = data.get("prompt", "").strip()
    if not prompt:
        raise ValidationError("Prompt cannot be empty.")

    if len(prompt) > Config.MAX_PROMPT_LENGTH:
        raise ValidationError(
            f"Prompt exceeds maximum length of {Config.MAX_PROMPT_LENGTH} characters."
        )

    logger.info("Chat request received (length=%d)", len(prompt))

    return Response(
        ollama_service.stream_response(prompt),
        content_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",  # Disable proxy buffering for SSE
        },
    )
