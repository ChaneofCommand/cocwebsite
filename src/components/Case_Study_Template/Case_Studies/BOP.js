import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const BOP = () => (
  <CaseStudyPage
    title="HARLEY QUINN: BIRDS OF PREY PREMIERE AND INTERACTIVE EXPERIENCE"
    heroImage="BOP/BOP1.jpeg"
    details={[
      { label: "Client", value: "Warner Bros." },
      { label: "Location", value: "Times Square & AMC Empire 25 - 42nd St.: NYC, NY" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "1 Day" },
      { label: "Audience", value: "Theater: Private; Times Square: General Public" },
      { label: "Talent", value: "Margot Robbie, Ewan McGregor, Rosie Perez, Jurnee Smollett, Mary Elizabeth Winstead" },
    ]}
    photoFolder="BOP"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "BOP/BOP1.jpeg",
      "BOP/BOP10.jpeg",
      "BOP/BOP11.jpeg",
      "BOP/BOP12.jpeg",
      "BOP/BOP13.jpeg",
      "BOP/BOP15.jpeg",
      "BOP/BOP16.jpeg",
      "BOP/BOP14.jpeg",
      "BOP/BOP17.jpeg",
      "BOP/BOP18.jpeg",
      "BOP/BOP19.jpeg",
      "BOP/BOP2.jpeg",
      "BOP/BOP3.jpeg",
      "BOP/BOP4.jpeg",
      "BOP/BOP5.jpeg",
      "BOP/BOP6.jpeg",
      "BOP/BOP8.jpeg",
      "BOP/BOP9.jpeg",
      "BOP/BOP7.jpeg",
      "BOP/BOP20.jpg",
    ]}
    */
  >
    CoC produced the
    premiere cast screening, customizing the movie theater and
    creating takeaways for attendees. In celebration, this
    included fully immersive and interactive photo experiences in
    the adjacent Times Square. CoC recreated various scenes from
    Harley Quinn’s life, including her living room; favorite night
    club; and a custom confetti dome, which each featured
    different photo opportunities. We cast 50 Harley Quinns to
    roam the square and interact with guests before the real cast
    took the stage.
  </CaseStudyPage>
);

export default BOP;
