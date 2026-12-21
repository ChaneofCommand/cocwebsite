import React from "react";
import { PressLinks, PLBox, LinkHeader, PLink, PA } from "../Case_Study_Template";

/**
 * "PRESS LINKS:" list.
 * links: [{ label: "Time Out New York", url: "https://..." }, ...]
 * Renders nothing when there are no links.
 */
const PressLinkList = ({ links = [] }) => {
  if (links.length === 0) return null;

  return (
    <PressLinks>
      <PLBox>
        <LinkHeader>PRESS LINKS: </LinkHeader>
      </PLBox>
      {links.map(({ label, url }) => (
        <PLBox key={url}>
          <PLink>
            {label}:{" "}
            <PA target="_blank" rel="noopener noreferrer" href={url}>
              {url}
            </PA>
          </PLink>
        </PLBox>
      ))}
    </PressLinks>
  );
};

export default PressLinkList;
