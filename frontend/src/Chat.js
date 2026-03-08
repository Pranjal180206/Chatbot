import React, { useRef, useEffect } from "react";

import { useChat } from "./hooks/useChat";
import MessageBubble from "./components/MessageBubble";
import ChatInput from "./components/ChatInput";
import TypingIndicator from "./components/TypingIndicator";
import WelcomeMessage from "./components/WelcomeMessage";

/**
 * Chat — Main chat interface component.
 *
 * Orchestrates sub-components and the useChat hook.
 * All business logic lives in the hook; all rendering in sub-components.
 */
const Chat = () => {
  const { messages, inputValue, isLoading, setInputValue, sendMessage } =
    useChat();
  const messagesEndRef = useRef(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-container">
      {/* Messages Area */}
      <div className="messages-container">
        {messages.length === 0 && <WelcomeMessage />}

        {messages.map((message, index) => (
          <MessageBubble key={index} message={message} />
        ))}

        {isLoading && messages[messages.length - 1]?.content === "" && (
          <TypingIndicator />
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <ChatInput
        value={inputValue}
        onChange={setInputValue}
        onSend={sendMessage}
        disabled={isLoading}
      />
    </div>
  );
};

export default Chat;