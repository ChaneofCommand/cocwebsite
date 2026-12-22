import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Brown = () => (
  <CaseStudyPage
    title="BenRiach + The GlenDronach tasting events"
    heroImage="Brown/180320_BenRiach_APINES_6949.jpg"
    details={[
      { label: "Client", value: "Brown-Forman" },
      { label: "Location", value: "San Francisco, Chicago and New York City" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "6 nights" },
      { label: "Audience", value: "VIP/Media" },
      { label: "Talent", value: "Master Blender, Dr. Rachel Barrie" },
    ]}
    photoFolder="Brown"
  >
    Liquor
    distributor Brown-Forman tapped CoC to organize VIP/media
    tasting events for its ultra-premium Scotch whiskey brands
    BenRiach and The GlenDronach in San Francisco, Chicago and New
    York,. Project work for the event series, which included
    meet-and-greets with Master Blender Dr. Rachel Barrie in each
    city, included venue scouting, staffing and site
    operations/management.
  </CaseStudyPage>
);

export default Brown;
