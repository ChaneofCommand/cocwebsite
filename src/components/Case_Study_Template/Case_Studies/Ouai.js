import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Ouai = () => (
  <CaseStudyPage
    title="Ouai Dry Sheets Launch & Press Preview"
    heroImage="Ouai/IMG_8337.JPG"
    details={[
      { label: "Client", value: "Mass Appeal" },
      { label: "Role", value: "Executive Producer, Creative & Design Director" },
      { label: "Location", value: "New York City" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "One Day" },
      { label: "Audience", value: "Press, VIPs, Member Shoppers" },
      { label: "Talent", value: "John Legend, Chrissy Teigen, Bella Hadid, Jen Atkin" },
      { label: "", value: "" },
    ]}
    pressLinks={[
      {
        label: "Galore Mag",
        url: "https://galoremag.com/jen-atkin-kim-kardashian-hairstylist-tell-us-how-everyones-going-to-want-their-hair-in-2018/",
      },
      {
        label: "Beauty Matter",
        url: "https://beautymatter.com/articles/ouai-haircare-anti-frizz-sheets-launch-this-sheet-is-the-real-deal",
      },
      {
        label: "Pop Sugar",
        url: "https://www.popsugar.com/beauty/ouai-launches-anti-frizz-sheets-44365086",
      },
    ]}
    photoFolder="Ouai"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "Ouai/IMG_8338.JPG",
      "Ouai/IMG_8337.JPG",
      "Ouai/IMG_8344.JPG",
      "Ouai/IMG_8340.JPG",
      "Ouai/IMG_8347.JPG",
      "Ouai/IMG_8412 copy 3.JPG",
    ]}
    */
  >
    CoC worked with
    haircare, bodycare and fragrance brand Ouai to produce a press
    preview/launch and retail mini-popup for the debut of its
    inaugural line of dry sheets. To bring the theme to life, CoC
    turned the pop-up site into a mini-laundromat, and created
    props including a prototype magazine. CoC oversaw the creative
    design, install and staffing for the event, which included
    celebrity meet-and-greets and photo-ops with talent John
    Legend, Chrissy Teigen, Bella Hadid and celebrity hairstylist
    (and Ouai founder) Jen Atkin.
  </CaseStudyPage>
);

export default Ouai;
