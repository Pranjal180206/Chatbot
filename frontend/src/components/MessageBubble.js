import React from "react";
import { formatMessage } from "../utils/formatMessage";

/**
 * Renders a single chat message bubble.
 *
 * @param {{ type: "user"|"bot", content: string }} props.message
 */
const MessageBubble = ({ message }) => {
  const isUser = message.type === "user";
  const className = `message ${isUser ? "user-message" : "bot-message"}`;

  return (
    <div className={className}>
      <div className="message-content">
        {isUser ? message.content : formatMessage(message.content)}
      </div>
    </div>
  );
};

export default React.memo(MessageBubble);
