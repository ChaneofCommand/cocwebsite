import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const GovBall = () => (
  <CaseStudyPage
    title="GrubHub refueling station at governors ball 2021"
    heroImage="GrubHubXGovBall/GOV1.jpg"
    details={[
      { label: "Client", value: "GrubHub x Gov Ball" },
      { label: "Location", value: "Citi Field, NYC" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "1 Day" },
      { label: "Audience", value: "Gov Ball attendants" },
    ]}
    photoFolder="GrubHubXGovBall"
  >
    As a title stage
    sponsor of The Governors Ball Music Festival, GrubHub
    consulted with us to create a “Refueling Station” for
    concert-goers. featuring a temporary tattoo station; an
    interactive photo booth; and top local DJs spinning between
    main-stage sets. This included partnering with many of the
    festival’s restaurant partners and customizing a delivery
    system for expedited food deliveries to the footprint.
  </CaseStudyPage>
);

export default GovBall;
