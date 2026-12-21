import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Kith = () => (
  <CaseStudyPage
    title="Merry Kithmas"
    heroImage="KITH/KITH1.jpg"
    details={[
      { label: "Client", value: "KITH" },
      { label: "Location", value: "KITH, SoHo NYC" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "40 days" },
      { label: "Audience", value: "Kith Shoppers" },
    ]}
    photos={[
      "KITH/KITH1.jpg",
      "KITH/KITH2.jpg",
      "KITH/KITH3.jpg",
    ]}
  >
    CoC worked with
    celebrated streetwear brand KITH to build a custom, holiday
    living room set in the gallery space of their flagship store
    in SoHo, NYC. The space was outfitted with a gift wrapping
    station that we staffed through the month, where shoppers
    could get their packages wrapped in custom KITH gift wrap.
  </CaseStudyPage>
);

export default Kith;
