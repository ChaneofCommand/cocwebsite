import React from "react";
import { MdArrowOutward } from "react-icons/md";
import {
  PressSection,
  PressHeading,
  PressList,
  PressItem,
  PressLink,
} from "./PressLinkList.styles";

/**
 * "PRESS" list. Each row shows the outlet name and links to the article.
 * links: [{ label: "Time Out New York", url: "https://..." }, ...]
 * Renders nothing when there are no links.
 */
const PressLinkList = ({ links = [] }) => {
  if (links.length === 0) return null;

  return (
    <PressSection>
      <PressHeading>PRESS</PressHeading>
      <PressList>
        {links.map(({ label, url }) => (
          <PressItem key={url}>
            <PressLink
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
            >
              {label}
              <MdArrowOutward aria-hidden="true" />
            </PressLink>
          </PressItem>
        ))}
      </PressList>
    </PressSection>
  );
};

export default PressLinkList;
