import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Rodarte = () => (
  <CaseStudyPage
    title="Art by Rodarte"
    heroImage="Rodarte/IMG_1897.jpg"
    details={[
      { label: "Client", value: "Rodarte/IMG Fashion Week" },
      { label: "Location", value: "New York City" },
      { label: "Agency", value: "Chane of Command and Baskin Events" },
      { label: "Duration", value: "One Week (Fashion Week)" },
      { label: "Audience", value: "Fashionistas; NYFW Attendees; general public" },
      { label: "Talent", value: "Kate and Laura Mulleavy; Maude Apatow; Claire Danes" },
    ]}
    pressLinks={[
      {
        label: "New York Times",
        url: "https://www.nytimes.com/2022/02/16/style/ny-fashion-week-2022-parties.html",
      },
      {
        label: "WWD",
        url: "https://wwd.com/fashion-news/designer-luxury/rodartes-kate-and-laura-mulleavy-talk-fashion-off-and-on-the-runway-1235070836/",
      },
      {
        label: "Just Jared",
        url: "https://www.justjared.com/photo-gallery/4703543/jasmin-savoy-brown-maude-apatow-rodarte-event-05/",
      },
      {
        label: "Grazia Magazine",
        url: "https://graziamagazine.com/us/articles/the-art-of-rodarte-celebrates-mulleavy-sisters-creative-success/",
      },
    ]}
    photoFolder="Rodarte"
  >
    IMG Focus hired
    CoC to bring the world of fashion label and design house
    Rodarte to life during New York Fashion Week with an immersive
    exhibition at New York’s Spring Studios. In addition to
    showcasing iconic looks from nearly 20 years of Rodarte
    collections, the exhibit, powered by Yahoo technology,
    featured project-mapped holograms of Rodarte founders Kate and
    Laura Mulleavy’s designs from movies “Black Swan,” and “Sing
    2” and a Q+A with actress Maude Apatow.<br />
    CoC oversaw the
    crating and shipping of garments across coasts, hiring
    museum-grade staffing to dress mannequins, scanning hi-res
    film cells to create projection mapped holograms, among other
    fine-tuned details to bring the experience to life.
  </CaseStudyPage>
);

export default Rodarte;
