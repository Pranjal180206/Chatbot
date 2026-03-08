import React from "react";

/**
 * Animated typing indicator (three bouncing dots).
 */
const TypingIndicator = () => (
  <div className="message bot-message">
    <div className="message-content">
      <div className="typing-indicator" aria-label="AI is typing">
        <span />
        <span />
        <span />
      </div>
    </div>
  </div>
);

export default React.memo(TypingIndicator);
