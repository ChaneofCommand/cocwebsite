import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const AdidasConcepts = () => (
  <CaseStudyPage
    title="Adidas x CONCEPTS"
    heroImage="AdidasConcepts/adidas-concepts-boston-4.jpeg"
    details={[
      { label: "Client", value: "Adidas" },
      { label: "Location", value: "Boston" },
      { label: "Agency", value: "Chane of Command and ASK (Adidas in-house agency)" },
      { label: "Duration", value: "1 year" },
      { label: "Audience", value: "Sneakerheads; fashionistas; loyal Adidas customers" },
      { label: "Talent", value: "Chef Tiffani Faison, DJ Brek One, Boston Red Sox" },
      { label: "", value: "" },
    ]}
    pressLinks={[
      {
        label: "Kicks on Fire",
        url: "https://www.kicksonfire.com/adidas-x-concepts-store-boston/",
      },
    ]}
    photoFolder="AdidasConcepts"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "AdidasConcepts/3AB84A64-5AFC-4EC0-A875-B475B2D24132.JPG",
      "AdidasConcepts/Copy of F5830F30-2336-4340-9CEA-BE09AAEB2B08.JPG",
      "AdidasConcepts/IMG_0613.JPG",
      "AdidasConcepts/IMG_3922.JPG",
      "AdidasConcepts/IMG_3938.JPG",
      "AdidasConcepts/IMG_0617.JPG",
      "AdidasConcepts/Copy of adidas-concepts-boston-1.jpeg",
      "AdidasConcepts/Copy of adidas-concepts-recap-13.jpeg",
      "AdidasConcepts/Sid_Lee-Adidas_Concepts_Sanctuary-06.jpeg",
      "AdidasConcepts/adidas-concepts-hunt-recap-day-1-cambridge-6.jpeg",
      "AdidasConcepts/adidas-concepts-boston1.jpeg",
      "AdidasConcepts/adidas-concepts-boston-4.jpeg",
      "AdidasConcepts/adidas-concepts-boston-1.jpeg",
      "AdidasConcepts/adidas-concepts-hunt-recap-day-2-fenway-2.jpeg",
      "AdidasConcepts/adidas-concepts-hunt-recap-day-3-finishline-6.jpeg",
      "AdidasConcepts/adidas-concepts-recap-18.jpeg",
      "AdidasConcepts/adidas-concepts-hunt-recap-day-2-fenway-3.jpeg",
      "AdidasConcepts/adidas-concepts-recap-14.jpeg",
      "AdidasConcepts/adidas-concepts-recap-21.jpeg",
      "AdidasConcepts/adidas-concepts-recap-8.jpeg",
      "AdidasConcepts/adidas-concepts-recap-7.jpeg",
      "AdidasConcepts/adidas-concepts-recap-6.jpeg",
      "AdidasConcepts/adidas-concepts-recap.jpeg",
      "AdidasConcepts/adidas_x_cncpts_01_hero.jpeg",
    ]}
    */
  >
    Sneaker boutique
    CONCEPTS and Adidas teamed to open a co-branded retail space
    on Boston’s Newbury St. COC was hired to help design the space
    and direct the marketing rollout. We produced the Grand
    Opening, which included a week-long, city scavenger hunt for
    consumers; a VIP party for influencers with celebrity chef
    Tiffani Faison (Top Chef, Chopped); and a ribbon cutting with
    the local business association.
  </CaseStudyPage>
);

export default AdidasConcepts;
