/**
 * API Service Layer
 *
 * Centralizes all backend communication. Uses Server-Sent Events (SSE)
 * for streaming chat responses from the Ollama-powered backend.
 */

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8000";

/**
 * Send a chat message and stream the AI response.
 *
 * @param {string}   prompt     - The user's message.
 * @param {function} onChunk    - Called with each text chunk as it arrives.
 * @param {function} onDone     - Called when the stream completes.
 * @param {function} onError    - Called with an error message if something fails.
 * @param {AbortSignal} [signal] - Optional AbortSignal for request cancellation.
 */
export async function sendChatMessage(
  prompt,
  { onChunk, onDone, onError, signal } = {}
) {
  try {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
      signal,
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body.error || `Server error (${response.status})`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const text = decoder.decode(value);
      const lines = text.split("\n");

      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;

        try {
          const data = JSON.parse(line.slice(6));

          if (data.error) {
            onError?.(data.error);
            return;
          }
          if (data.response) {
            onChunk?.(data.response);
          }
          if (data.done) {
            onDone?.();
            return;
          }
        } catch {
          // Skip malformed JSON chunks
        }
      }
    }

    onDone?.();
  } catch (err) {
    if (err.name === "AbortError") return;
    onError?.(err.message || "Failed to connect to the server.");
  }
}
