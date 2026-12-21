import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const NorthFace = () => (
  <CaseStudyPage
    title="More Than A Jacket at Dick’s House of Sport"
    heroImage="TheNorthFace/NF1.jpg"
    details={[
      { label: "Client", value: "The North Face" },
      { label: "Location", value: "Knoxville, TN + Rochester, NY" },
      { label: "Agency", value: "Chane of Command + Dick's House of Sport" },
      { label: "Duration", value: "2 WEEKS" },
      { label: "Audience", value: "TNF SHOPPERS/OWNERS;" },
    ]}
    photos={[
      "TheNorthFace/NF1.jpg",
      "TheNorthFace/NF2.jpg",
      "TheNorthFace/NF3.jpg",
    ]}
  >
    CoC worked with key retail
    partner, Dick’s House of Sport, to amplify the message of The North
    Face’s ‘More Than a Jacket’ initiative, a campaign celebrating the
    memories outdoor enthusiasts have made while wearing its outerwear.
    For two weeks during the holiday retail rush, we created and staffed a
    customization station at each store for shoppers and existing TNF
    jacket wearers to customize their jacket’s interior with a selection
    of custom patches.
  </CaseStudyPage>
);

export default NorthFace;
