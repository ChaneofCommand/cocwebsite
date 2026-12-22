import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const GoogleP = () => (
  <CaseStudyPage
    title={"Google Pixel X YouTube Music \"Sights of Sound\" Tour"}
    heroImage="GooglePixel/IMG_1998.jpg"
    details={[
      { label: "Client", value: "Google" },
      { label: "Location", value: "San Francisco, Los Angeles, Austin, Miami, Atlanta" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "Two Months" },
      { label: "Audience", value: "Genral Public; Music Fans; Phone Consumers" },
      { label: "Talent", value: "J Balvin, Ella Mai, Future, Marshmello" },
      { label: "", value: "" },
    ]}
    pressLinks={[
      {
        label: "Android Authority",
        url: "https://www.androidauthority.com/google-sights-of-sound-pixel-3-921344/",
      },
      {
        label: "Patch",
        url: "https://patch.com/georgia/midtown/sights-sound-set-weekend-ponce-city-market",
      },
      {
        label: "9 to 5 Google",
        url: "https://9to5google.com/2018/11/02/google-pixel-3-pop-up/",
      },
    ]}
    photoFolder="GooglePixel"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "GooglePixel/FullSizeRender-4.JPG",
      "GooglePixel/FullSizeRender-2.JPG",
      "GooglePixel/IMG_1920.jpg",
      "GooglePixel/IMG_1707.JPG",
      "GooglePixel/IMG_2572.jpg",
      "GooglePixel/IMG_1998.jpg",
      "GooglePixel/Renderings_LA_4.png",
      "GooglePixel/Renderings_LA_5.png",
    ]}
    */
  >
    Sights of Sound,
    an interactive photo experience guided by the Google Pixel 3,
    toured five cities, including a stop in Miami for Art Basel,
    highlighting partners Google Pixel and YouTube Music. The
    pop-up shop featured various music-themed rooms, where guests
    could step into the immersive worlds of their favorite artists
    and win prizes. At night, the space transformed into the
    perfect backdrop for VIP parties.
  </CaseStudyPage>
);

export default GoogleP;
