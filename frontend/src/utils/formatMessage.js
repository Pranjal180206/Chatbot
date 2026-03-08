/**
 * Safe message formatter.
 *
 * Converts a subset of Markdown (bold, bullets, numbered lists, line breaks)
 * into React elements — WITHOUT using dangerouslySetInnerHTML.
 */
import React from "react";

/**
 * Parse a message string and return an array of React elements.
 *
 * Supported syntax:
 *  - **bold**
 *  - * bullet items
 *  - 1. numbered items
 *  - newlines
 *
 * @param {string} content - Raw message text from the AI.
 * @returns {React.ReactNode[]}
 */
export function formatMessage(content) {
  if (!content) return [];

  const lines = content.split("\n");

  return lines.map((line, lineIndex) => {
    // Process inline bold markers: **text**
    const parts = [];
    const boldRegex = /\*\*(.*?)\*\*/g;
    let lastIndex = 0;
    let match;

    // Determine prefix for list items
    let prefix = "";
    let processedLine = line;

    // Bullet point: "* text" or "- text"
    const bulletMatch = line.match(/^(\*|-)\s+(.*)$/);
    if (bulletMatch) {
      prefix = "• ";
      processedLine = bulletMatch[2];
    }

    // Numbered list: "1. text"
    const numberedMatch = line.match(/^(\d+)\.\s+(.*)$/);
    if (numberedMatch) {
      prefix = `${numberedMatch[1]}. `;
      processedLine = numberedMatch[2];
    }

    // Parse inline bold
    while ((match = boldRegex.exec(processedLine)) !== null) {
      if (match.index > lastIndex) {
        parts.push(processedLine.slice(lastIndex, match.index));
      }
      parts.push(
        <strong key={`b-${lineIndex}-${match.index}`}>{match[1]}</strong>
      );
      lastIndex = boldRegex.lastIndex;
    }

    // Remaining text after last bold match
    if (lastIndex < processedLine.length) {
      parts.push(processedLine.slice(lastIndex));
    }

    // If no parts were generated, use the processedLine as-is
    if (parts.length === 0 && processedLine) {
      parts.push(processedLine);
    }

    return (
      <React.Fragment key={`line-${lineIndex}`}>
        {lineIndex > 0 && <br />}
        {prefix}
        {parts}
      </React.Fragment>
    );
  });
}
