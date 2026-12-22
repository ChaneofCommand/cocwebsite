import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Busch = () => (
  <CaseStudyPage
    title="TreeWork"
    heroImage="Busch/BB3.jpg"
    details={[
      { label: "Client", value: "Anheuser Busch (Busch Beer)" },
      { label: "Location", value: "Craig, CO" },
      { label: "Agency", value: "M&C Saatchi" },
      { label: "Duration", value: "10 days" },
      { label: "Audience", value: "Treework guests" },
    ]}
    photoFolder="Busch"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "Busch/BB1.jpg",
      "Busch/BB3.jpg",
      "Busch/BB2.jpg",
      "Busch/BB6.jpg",
      "Busch/BB7.jpg",
      "Busch/BB8.jpg",
      "Busch/BB9.jpg",
    ]}
    */
  >
    TREEWORK, a
    custom, remote communal work space in the wild. With
    work-from-home becoming the norm, Busch Light wanted to put a
    big twist on what WFH could mean. CoC produced a fully-custom
    workspace trailer and planned the week-long guest experience
    lost in the woods, overlooking Yampa Valley.
  </CaseStudyPage>
);

export default Busch;
