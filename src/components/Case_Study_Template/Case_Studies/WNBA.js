import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const WNBA = () => (
  <CaseStudyPage
    title="Line'Em Up"
    heroImage="WNBA/wnbaimg1.png"
    details={[
      { label: "Client", value: "WNBA" },
      { label: "Location", value: <>Opening Event - Brooklyn Bridge Park<br />National Campaign - state and city parks across North America and The Netherlands</> },
      { label: "Agency", value: <>Joan Studios - Creative agency<br />Chane of Command - Production</> },
      { label: "Duration", value: <>Date Launch Event 3pm - 6pm<br />National Campaign - ongoing</> },
      { label: "Audience", value: "Female basketball players" },
      { label: "Talent", value: "New York Liberty's Marquesha Davis" },
    ]}
    pressLinks={[
      {
        label: "WNBA",
        url: "https://lineemup.wnba.com/",
      },
      {
        label: "FOX5 New York",
        url: "https://www.fox5ny.com/news/wnba-line-line-em-up-basketball-court",
      },
      {
        label: "NBC Sports",
        url: "https://www.nbcsports.com/wnba/news/wnbas-line-em-up-initiative-has-leagues-three-point-line-installed-at-outdoor-courts-around-the-country",
      },
      {
        label: "BALLISLIFE.COM",
        url: "https://ballislife.com/exclusive-wnba-exec-speaks-about-line-em-up-initiative/",
      },
      {
        label: "amNY",
        url: "https://www.amny.com/sports/wnba-line-em-up-6-15-25/",
      },
    ]}
    videos={["Videos/WNBA/WNBA1.mp4", "Videos/WNBA/WNBA2.mp4"]}
    photos={[
      "WNBA/wnbaimg1.png",
    ]}
  >
    The WNBA's Line'Em
    Up initiative, seeks to inspire young women across North
    America to embrace basketball through the groundbreaking
    inclusion of the women's 3 point line in public basketball
    courts. The initiative started off with a bang with the
    hosting of a 5v5 scrimmage between 2 local NYC high school
    basketball teams at New York's iconic Brooklyn Bridge Park.
  </CaseStudyPage>
);

export default WNBA;
