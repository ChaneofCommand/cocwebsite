import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Markforged = () => (
  <CaseStudyPage
    title="Markforged IPO Launch Experience"
    heroImage="Markforged/250_1.jpg"
    details={[
      { label: "Client", value: "Markforged" },
      { label: "Location", value: "NY Stock Exchange" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "1 Day" },
      { label: "Audience", value: "Private; Broadcast" },
    ]}
    photoFolder="Markforged"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "Markforged/250_2.jpg",
      "Markforged/250_3.jpg",
      "Markforged/250_1.jpg",
      "Markforged/250_4.jpg",
      "Markforged/Marforged5.jpg",
      "Markforged/Markforged.jpg",
      "Markforged/Markforged10.jpg",
      "Markforged/Markforged11.jpg",
      "Markforged/Markforged12.jpg",
      "Markforged/Markforged13.jpg",
      "Markforged/Markforged14.jpg",
      "Markforged/Markforged15.jpg",
      "Markforged/Markforged16.jpg",
      "Markforged/Markforged17.jpg",
      "Markforged/Markforged18.jpg",
      "Markforged/Markforged19.jpg",
      "Markforged/Markforged2.jpg",
      "Markforged/Markforged250.jpg",
      "Markforged/Markforged20.jpg",
      "Markforged/Markforged3.jpg",
      "Markforged/Markforged310.jpg",
      "Markforged/Markforged4.jpg",
      "Markforged/Markforged5.jpg",
      "Markforged/Markforged6.jpg",
      "Markforged/Markforged7.jpg",
      "Markforged/Markforged8.jpg",
      "Markforged/Markforged9.jpg",
    ]}
    */
  >
    To celebrate 3D
    printing and manufacturing company Markforged’s listing on the
    New York Stock Exchange, CoC produced a full day of
    activities, press tapings and on-site branding opportunities.
    The centerpiece was custom pedestals made to showcase 3D
    printers in action on “the floor.” We leveraged every branding
    opportunity — and created new ones — including various print
    and digital assets... right down to the closing bell, rung
    from a bell made from one of the printers.
  </CaseStudyPage>
);

export default Markforged;
