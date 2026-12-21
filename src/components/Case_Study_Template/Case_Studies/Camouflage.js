import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Camouflage = () => (
  <CaseStudyPage
    title="Camouflage By AiWeiWei"
    heroImage="Camouflage/camouflage3.jpeg"
    details={[
      { label: "Client", value: "Four Freedoms Conservancy" },
      { label: "Location", value: <>Four Freedoms State Park<br />Roosevelt Island, NY</> },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "September - November 2025" },
      { label: "Audience", value: "General Public" },
      { label: "Talent", value: "AiWeiWei" },
    ]}
    pressLinks={[
      {
        label: "Four Freedoms Conservancy",
        url: "https://www.fdrfourfreedomspark.org/art-x-freedom/",
      },
      {
        label: "PBS",
        url: "https://www.pbs.org/newshour/show/ai-weiweis-camouflage-art-installation-reflects-on-fdrs-four-freedoms",
      },
      {
        label: "The Architect's Newspaper",
        url: "https://www.archpaper.com/2025/09/ai-weiwei-installation-roosevelt-island/",
      },
      {
        label: "The Art Newspaper",
        url: "https://www.theartnewspaper.com/2025/09/03/ai-weiwei-camouflage-cat-four-freedoms-park-new-york",
      },
    ]}
    videos={["Videos/Camouflage/Camouflage1.mp4", "Videos/Camouflage/fourfreedoms.mp4"]}
    photos={[
      "Camouflage/camouflage1.jpg",
      "Camouflage/camouflage2.jpg",
      "Camouflage/camouflage3.jpeg",
      "Camouflage/camouflage4.jpeg",
    ]}
  >
    In the fall of 2025, the grand Four Freedoms Memorial situated at the tip of the Four Freedoms State Park on Roosevelt Island, was entirely wreathed in a layer of camouflage. Designed by Renowned contemporary artitst Aiweiwei; "Camouflage" seeks to convey the modern nuances of war.
    Relating pets left behind in war, to cats left behind at the cat sanctuary on Roosevelt island, Aiweiwei's "Camouflauge" is comprised of several different images of cats rather than abstract shapes. The hallowed setting of the memorial to Roosevelt's Four Freedomns: of speech, from fear, of worship, and from want; Coupled with a Ukranian proverb "Кому війна, кому мати рідна" which says for some people, war is war; for others, war is the dear mother'
    brings to light the duality of war, where some profit and many suffer and at what cost. The exhibit also had an interactive experience for guests, who were welcome to write positive messages on the back of colorful ribbons, each printed with one of the four freedoms, which they could then themselves tie onto the camouflage for all to see.
  </CaseStudyPage>
);

export default Camouflage;
