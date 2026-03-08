"""
Ollama LLM service layer.

Encapsulates all interaction with the Ollama API, providing a clean
interface for the rest of the application.
"""

import json
import logging

import ollama

from config import Config

logger = logging.getLogger(__name__)


class OllamaService:
    """Service for interacting with the Ollama LLM."""

    def __init__(self):
        self._client = ollama.Client(host=Config.OLLAMA_HOST)
        self._model = Config.MODEL_NAME
        self._system_prompt = Config.SYSTEM_PROMPT

    def stream_response(self, prompt: str):
        """
        Generator that yields SSE-formatted chunks from the Ollama model.

        Args:
            prompt: The user's message to send to the model.

        Yields:
            str: SSE-formatted data lines (``data: {...}\\n\\n``).
        """
        try:
            for chunk in self._client.generate(
                model=self._model,
                prompt=prompt,
                system=self._system_prompt,
                stream=True,
            ):
                if "response" in chunk:
                    payload = json.dumps({"response": chunk["response"]})
                    yield f"data: {payload}\n\n"

                if chunk.get("done", False):
                    yield f"data: {json.dumps({'done': True})}\n\n"
                    return

        except ollama.ResponseError as exc:
            logger.error("Ollama API error: %s", exc)
            yield f"data: {json.dumps({'error': 'Model temporarily unavailable.'})}\n\n"
        except Exception as exc:
            logger.exception("Unexpected error during LLM streaming: %s", exc)
            yield f"data: {json.dumps({'error': 'An internal error occurred.'})}\n\n"


# Module-level singleton — created once, reused across requests.
ollama_service = OllamaService()
