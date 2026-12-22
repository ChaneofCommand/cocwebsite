import React from "react";
import { DescriptionText } from "./CaseStudyDescription.styles";

/**
 * The main text of a case study. Put <br /> in the text to start a new
 * paragraph:
 *
 *   First paragraph.<br />
 *   Second paragraph.
 */
const CaseStudyDescription = ({ children }) => {
  const paragraphs = [[]];
  React.Children.toArray(children).forEach((child) => {
    if (child.type === "br") paragraphs.push([]);
    else paragraphs[paragraphs.length - 1].push(child);
  });

  const filled = paragraphs.filter((parts) =>
    parts.some((part) => typeof part !== "string" || part.trim())
  );
  if (filled.length === 0) return null;

  return (
    <DescriptionText>
      {filled.map((parts, index) => (
        <p key={index}>{parts}</p>
      ))}
    </DescriptionText>
  );
};

export default CaseStudyDescription;
