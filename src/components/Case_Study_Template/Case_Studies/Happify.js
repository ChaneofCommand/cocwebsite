import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Happify = () => (
  <CaseStudyPage
    title="Yoga in the Park"
    heroImage="Happify/Happify3.jpg"
    details={[
      { label: "Client", value: "Happify" },
      { label: "Location", value: "Bryant Park, NYC" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "Summer 2021 (10x)" },
      { label: "Audience", value: "New Yorkers (Free admission)" },
    ]}
    photoFolder="Happify"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "Happify/Happify3.jpg",
      "Happify/Happify2.png",
      "Happify/Happify1.jpg",
    ]}
    */
  >
    To help spread
    awareness for their app, Happify enlisted CoC to identify and
    produce a wellness partnership for them. Bryant Park’s weekly
    yoga series, free to hundreds of New Yorkers each summer, was
    a homerun ,offering multiple branding opportunities and social
    media tie-ins. <br />CoC coordinated all aspects of the partnership,
    held each Wednesday for 10 consecutive weeks, including a
    weekly pop-up station with various ‘surprise-and-delight’
    gifts for participants.
  </CaseStudyPage>
);

export default Happify;
