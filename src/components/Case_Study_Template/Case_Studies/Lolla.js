import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Lolla = () => (
  <CaseStudyPage
    title="GrubHub refueling station at Lollapalooza 2021"
    heroImage="GrubHubXLolla/LOLLA4.jpg"
    details={[
      { label: "Client", value: "GrubHub x Lolla" },
      { label: "Location", value: "Chicago’s Grant Park" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "4 Days" },
      { label: "Audience", value: "Lollapalooza attendants" },
    ]}
    photos={[
      "GrubHubXLolla/LOLLA2.jpg",
      "GrubHubXLolla/LOLLA4.jpg",
      "GrubHubXLolla/LOLLA5.jpg",
      "GrubHubXLolla/LOLLA6.jpg",
      "GrubHubXLolla/LOLLA7.jpg",
      "GrubHubXLolla/lolla1new.jpg",
      "GrubHubXLolla/lollanew2.jpg",
      "GrubHubXLolla/lollanew3.jpg",
    ]}
  >
    As a title stage
    sponsor of Lollapalooza, GrubHub consulted with us to create a
    “Refueling Station” for concert-goers This included a DIY bead
    station; phone charging lockers; interactive photo moments and
    booth; and space for partner influencers to hold panel
    conversations and meet-and-greets with guests.
  </CaseStudyPage>
);

export default Lolla;
