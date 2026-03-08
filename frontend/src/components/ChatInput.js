import React from "react";
import { MAX_INPUT_LENGTH } from "../constants";

/**
 * Chat input field with send button.
 *
 * @param {Object}   props
 * @param {string}   props.value     - Current input value.
 * @param {function} props.onChange   - Input change handler.
 * @param {function} props.onSend    - Send button click / Enter handler.
 * @param {boolean}  props.disabled  - Whether input is disabled (loading).
 */
const ChatInput = ({ value, onChange, onSend, disabled }) => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="input-container">
      <input
        id="chat-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your message..."
        className="input"
        disabled={disabled}
        maxLength={MAX_INPUT_LENGTH}
        aria-label="Chat message input"
      />
      <button
        id="send-button"
        onClick={onSend}
        disabled={!value.trim() || disabled}
        className="send-button"
        aria-label="Send message"
      >
        Send
      </button>
    </div>
  );
};

export default React.memo(ChatInput);
