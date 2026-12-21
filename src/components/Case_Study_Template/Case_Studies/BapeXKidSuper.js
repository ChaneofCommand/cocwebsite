import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const BapeXKidSuper = () => (
  <CaseStudyPage
    title="bape x kidsuper screen printing class"
    heroImage="BapeXKidSuper/Bape1.jpg"
    details={[
      { label: "Client", value: "A Bathing Ape & Kidsuper" },
      { label: "Location", value: <>Kidsuper Studios<br />Brooklyn, NY</> },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "3 Sessions between 5pm-10pm" },
      { label: "Audience", value: "Invited Influencers" },
      { label: "Talent", value: "Kidsuper & DJ Omar" },
    ]}
    pressLinks={[
      {
        label: "Bape",
        url: "https://en.jp.bape.com/blogs/news/asuperape-kidsuper",
      },
      {
        label: "Collab Review",
        url: "https://collabcode.substack.com/p/collab-review-kid-super-x-bape-spring",
      },
    ]}
    videos={["Videos/BapeXKidSuper/Bapevid1.mp4", "Videos/BapeXKidSuper/Bapevid2.mp4"]}
    photos={[
      "BapeXKidSuper/Bape1.jpg",
      "BapeXKidSuper/Bape2.jpg",
      "BapeXKidSuper/Bape3.jpg",
    ]}
  >
    In collboration with Bape, Kidsuper AKA Colm Dillane hosted a screenprinting class. During this class, invited infleuncers were able to select iconic Bape and Kidsuper prints which they got to learn how to apply themselves to Bape tshirts or any Bape clothing items that they brought with them from Dillane himself. Attendees were also able to get custom Bape tshirts printed in house by master screenprinters.
  </CaseStudyPage>
);

export default BapeXKidSuper;
