import React from "react";
import ReactPlayer from "react-player";
import {
  PlayerWrapper,
  PlayerWrapperSolo,
  PlayerDiv,
  PlayerDivSolo,
} from "../Case_Study_Template";
import useFirebaseUrls from "./useFirebaseUrls";

/**
 * Video players for a case study.
 * videos: Firebase Storage paths, e.g. ["Videos/WNBA/WNBA1.mp4"].
 * One video is centred on its own; two or more sit side by side.
 */
const VideoSection = ({ videos = [] }) => {
  const urls = useFirebaseUrls(videos);
  if (videos.length === 0) return null;

  const solo = videos.length === 1;
  const Wrapper = solo ? PlayerWrapperSolo : PlayerWrapper;
  const Slot = solo ? PlayerDivSolo : PlayerDiv;

  return (
    <Wrapper>
      {urls.map((url) => (
        <Slot key={url}>
          <ReactPlayer
            url={url}
            width="100%"
            height="100%"
            style={{ backgroundColor: "black" }}
            controls
          />
        </Slot>
      ))}
    </Wrapper>
  );
};

export default VideoSection;
