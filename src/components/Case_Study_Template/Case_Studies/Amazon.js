import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Amazon = () => (
  <CaseStudyPage
    title="Ad Week UnBoxed Closing Party presented by Amazon Ads"
    heroImage="AmazonAds/AA1.png"
    details={[
      { label: "Client", value: "Amazon Ads" },
      { label: "Location", value: "Hudson Yards Gardens & Plaza" },
      { label: "Agency", value: "Salt" },
      { label: "Duration", value: "5pm - 10pm" },
      { label: "Audience", value: "UnBoxed and Ad Week badge holders including a live Broadcast" },
      { label: "Talent", value: "Anderson .Paak and the Free Nationals, Natasha Diggs & Soul in the Horn, DJ Toy" },
    ]}
    photos={[
      "AmazonAds/AA1.png",
      "AmazonAds/AA2.jpg",
      "AmazonAds/AA3.jpg",
    ]}
  >
    Amazon Ads and Ad
    Week — the world's premier event for the marketing,
    advertising, and technology industries — continued their
    ongoing partnership with their UnBoxed afterparty.
    Post-pandemic, they went big with a concert experience at The
    Vessel at Hudson Yards. CoC managed budget, talent and venue
    from the top down, securing big- name talent like Anderson
    .Paak.
  </CaseStudyPage>
);

export default Amazon;
