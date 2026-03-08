/**
 * useChat — Custom hook for chat state management.
 *
 * Encapsulates messages, input state, loading status, and the
 * send-message workflow including SSE streaming.
 */
import { useState, useRef, useEffect, useCallback } from "react";

import { sendChatMessage } from "../services/api";
import { ERROR_MESSAGE } from "../constants";

/**
 * @returns {{ messages, inputValue, isLoading, setInputValue, sendMessage }}
 */
export function useChat() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Ref for aborting in-flight requests on unmount
  const abortRef = useRef(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const sendMessage = useCallback(async () => {
    const prompt = inputValue.trim();
    if (!prompt || isLoading) return;

    setInputValue("");
    setIsLoading(true);

    // Append user message
    setMessages((prev) => [...prev, { type: "user", content: prompt }]);

    // Append placeholder for bot response
    setMessages((prev) => [...prev, { type: "bot", content: "" }]);

    // Abort any previous request
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    let accumulated = "";

    await sendChatMessage(prompt, {
      signal: controller.signal,
      onChunk: (text) => {
        accumulated += text;
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { type: "bot", content: accumulated };
          return updated;
        });
      },
      onDone: () => {
        setIsLoading(false);
      },
      onError: (errorMsg) => {
        console.error("Chat error:", errorMsg);
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { type: "bot", content: ERROR_MESSAGE };
          return updated;
        });
        setIsLoading(false);
      },
    });

    // Safety net — ensure loading is cleared
    setIsLoading(false);
  }, [inputValue, isLoading]);

  return { messages, inputValue, isLoading, setInputValue, sendMessage };
}
