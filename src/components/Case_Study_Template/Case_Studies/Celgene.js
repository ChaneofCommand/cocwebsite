import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Celgene = () => (
  <CaseStudyPage
    title="iKU Launch"
    heroImage="Celgene/03012017Celgene5682.jpg"
    details={[
      { label: "Client", value: "Brown-Forman" },
      { label: "Location", value: "New Jersey; Austria" },
      { label: "Agency", value: "Chane of Command and Baskin Events" },
      { label: "Duration", value: "Semi-permanent" },
      { label: "Audience", value: "In-house Celgene team" },
    ]}
    photos={[
      "Celgene/03012017 Celgene 6445.jpg",
      "Celgene/03012017+Celgene+5836.jpg",
      "Celgene/03012017Celgene5682.jpg",
    ]}
  >
    Global
    bio-pharmaceutical company Celgene tapped CoC and our partner
    Baskin Events to build out a space on their New Jersey campus
    to introduce employees to their new internal research tool,
    iKU.<br /> We oversaw production of the permanent learning facility
    that featured a VR classroom, interactive theater experience
    and video tutorial pods. A two-day launch was held for key
    employees to get a first look at the space. Hundreds of
    employees from the Celgene campus attended to learn about iKU,
    enjoy refreshments and meet with the development team.<br /> We also
    produced a pop-up version of the experience at Celgene’s
    global conference in Austria.
  </CaseStudyPage>
);

export default Celgene;
