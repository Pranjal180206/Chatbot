import React from "react";
import { WELCOME_MESSAGE } from "../constants";

/**
 * Displayed when the chat history is empty.
 */
const WelcomeMessage = () => (
  <div className="welcome-message">{WELCOME_MESSAGE}</div>
);

export default React.memo(WelcomeMessage);
