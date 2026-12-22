import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const CanadaG = () => (
  <CaseStudyPage
    title="F&B Cart Pop-Up"
    heroImage="CanadaGoose/CanadaGooseCart21.jpg"
    details={[
      { label: "Client", value: "Canada Goose" },
      { label: "Location", value: "New York City, Chicago, Boston and Miami" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "Multiple Pop-Ups Over 3 Months" },
      { label: "Audience", value: "General Public" },
    ]}
    photoFolder="CanadaGoose"
  >
    Canada Goose
    engaged Chane of Command to create ‘surprise and delight’
    moments for shoppers during the busy, back-to-school season
    with custom F&B cart pop-ups at its Chicago, Boston and New
    York City stores.<br /> CoC managed the design and build out of the
    carts and all logistics operations, including transporting and
    delivering carts to the sites, coordinating with store staff,
    and working with local authorities to obtain the required
    permits.<br /> In Chicago, we built out an Italian ice station with
    flavors inspired by the brand’s various skews. After two
    successful weekends, the concept was expanded to Boston
    (Prudential Center) in the form of a boutique sorbet stand
    during college freshman arrival week. In New York City, the
    pop-up took the form of a beverage cart serving cafe
    specialties during a one-off in-store event.
  </CaseStudyPage>
);

export default CanadaG;
