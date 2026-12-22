import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Lululemon = () => (
  <CaseStudyPage
    title="Wundermost Pop-Up"
    details={[
      { label: "Client", value: "Lululemon" },
      { label: "Location", value: "New York City" },
      { label: "Agency", value: "Optimist Inc" },
      { label: "Duration", value: "3 weeks" },
      { label: "Audience", value: "General Public/Shoppers; Media, VIPs and Influencers" },
      { label: "Talent", value: "Shay Mitchell, Campaign Stylist Nell Kalonji" },
    ]}
    pressLinks={[
      {
        label: "Essence",
        url: "https://www.essence.com/lifestyle/living-well-lululemon-bodywear-collection/",
      },
      {
        label: "Hello Beautiful",
        url: "https://hellobeautiful.com/3977907/lululemon-bodyweat-wundermost/",
      },
    ]}
    photoFolder="LululemonWundermost"
  >
    Lululemon tapped
    CoC to oversee the creation of a one-of-a-kind New York City
    pop-up shop for the exclusive launch of its Wundermost
    bodywear collection, and innovative new 'Ultra Soft Nulu'
    fabric.<br /> After combing NYC for a perfect location, we selected
    a space in a landmarked building in SoHo, securing the
    necessary permits to paint the exterior green and turn the
    site into a neon beacon for the Lululemon brand on Manhattan’s
    chic West Broadway shopping strip.<br />
    Inside, we were tasked with
    the build, design and creative development of the "Gallery of
    Softness" — a space activating the Ultra Soft Nulu fabric
    through props, mannequins and even the walls, for maximum
    sensory experience — and overseeing operations, including
    staffing, styling and portrait (photography) stations, bespoke
    F&B color coordinated with the activation's green theme, an
    LED display gallery and a florist pop-up which continued the
    theme on the street outside.<br /> The three-week-long activation
    also saw CoC producing and managing three VIP special events
    with influencers.
  </CaseStudyPage>
);

export default Lululemon;
