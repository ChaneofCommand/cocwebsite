import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const AdidasCreator = () => (
  <CaseStudyPage
    title="Adidas Creator Park at Something In The Water Festival"
    heroImage="AdidasCreator/SITW19_AryaCollective_0427_132546_rohofoto.jpg"
    details={[
      { label: "Client", value: "Adidas, BWG" },
      { label: "Role", value: "Associate Producer, Site Ops, Staffing" },
      { label: "Location", value: "New Virginia Beach, VA" },
      { label: "Agency", value: "Chane of Command and Baskin Events (Creative by Kamp Grizzly)" },
      { label: "Duration", value: "3 Days" },
      { label: "Audience", value: "Festival attendees; general public" },
      { label: "Talent", value: "Pharrell, Pusha T, Deepak Chopra, DRAM, Jacquel Knight, various WNBA and NBA top players" },
      { label: "", value: "" },
    ]}
    pressLinks={[
      {
        label: "Respect Mag",
        url: "https://respect-mag.com/2019/04/something-in-the-water-festival-recap-pharrell-gives-virginia-something-to-be-proud-of/",
      },
      {
        label: "WAVY",
        url: "https://www.wavy.com/news/local-news/virginia-beach/petition-to-keep-sitw-basketball-court-has-more-than-10000-signatures/",
      },
      {
        label: "ABC Local News",
        url: "https://www.13newsnow.com/video/entertainment/music/sitwfest/beyond-the-music-something-in-the-water-has-a-lot-more-to-offer/291-a99ae0a5-87da-4c4d-890c-08a607ad4e02?jwsource=cl",
      },
    ]}
    videos={["Videos/SITW.mp4"]}
    photoFolder="AdidasCreator"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "AdidasCreator/D5LZr-CWAAIzutg.jpg",
      "AdidasCreator/D5Mk7ogWkAAArG-.jpg",
      "AdidasCreator/SITW19_AryaCollective_0426_074402_MichaelDrummond.jpg",
      "AdidasCreator/SITW19_AryaCollective_0426_075308_MichaelDrummond.jpg",
      "AdidasCreator/SITW19_AryaCollective_0426_075552_MichaelDrummond.jpg",
      "AdidasCreator/SITW19_AryaCollective_0426_074558_MichaelDrummond.jpg",
      "AdidasCreator/SITW19_AryaCollective_0427_132546_rohofoto.jpg",
      "AdidasCreator/SITW19_AryaCollective_0427_132834_rohofoto.jpg",
      "AdidasCreator/SITW19_AryaCollective_0427_133815_rohofoto.jpg",
      "AdidasCreator/SITW19_AryaCollective_0427_134530_rohofoto.jpg",
      "AdidasCreator/SITW19_AryaCollective_0427_151207_KaylaReefer.jpg",
      "AdidasCreator/SITW19_AryaCollective_0427_134434_rohofoto.jpg",
      "AdidasCreator/SITW19_AryaCollective_0427_153932_KaylaReefer.jpg",
      "AdidasCreator/SITW19_AryaCollective_0427_153115_KaylaReefer.jpg",
    ]}
    */
  >
    BBWG Live hired
    partners CoC and Baskin Events to help bring the adidas
    Creator Park at music superstar Pharrell’s inaugural Something
    in the Water festival to life. CoC oversaw logistics for the
    activation, centered around a custom pop-up basketball court
    on the Virginia Beach boardwalk that was free and open to the
    public.<br />
    Programming included opportunities to shoot hoops with
    celebrity participants (Pusha T, D.R.A.M.); boardwalk stage;
    multiple activation areas for consumers to participate. A
    dance competition featuring ten crews, selected and judged by
    Beyoncé choreographer Jacquel Knight, battled it out for a
    spot to perform at the festival with Pharrell; Other
    activities included court challenges on the beach basketball
    court, tote and sandal customization stations; and panels.<br />
    While challenges included a hurricane, which reduced the
    festival duration from three days to two, the activation
    proved so impactful that a petition to keep the basketball
    court at the site permanently generated over 10,000
    signatures.
  </CaseStudyPage>
);

export default AdidasCreator;
