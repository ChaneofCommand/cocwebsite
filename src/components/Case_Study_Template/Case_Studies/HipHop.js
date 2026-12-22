import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const HipHop = () => (
  <CaseStudyPage
    title="hip hop 'til infinity"
    heroImage="HipHop/A49U0300.jpg"
    details={[
      { label: "Client", value: "Mass Appeal" },
      { label: "Location", value: <>New York City, NY<br />Los Angeles, CA<br />+ More Cities Soon</> },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "45 Days (NYC); 4 Months (LA)" },
      { label: "Audience", value: "General Public: Hip-Hop Fans" },
      { label: "Talent", value: "Nas, Snoop Dogg, DJ Clark Kent, DJ Battlecat" },
    ]}
    pressLinks={[
      {
        label: "Time Out New York",
        url: "https://www.timeout.com/newyork/news/walk-through-50-years-of-hip-hop-history-at-this-new-immersive-exhibit-in-nyc-070623",
      },
      {
        label: "Billboard",
        url: "https://www.billboard.com/culture/product-recommendations/hip-hop-til-infinity-exhibition-how-get-tickets-1235554519/",
      },
      {
        label: "Thrillist",
        url: "https://www.thrillist.com/lifestyle/new-york/hip-hop-immersive-art-exhibit",
      },
      {
        label: "KTLA",
        url: "https://ktla.com/morning-news/hip-hop-til-infinity-honors-50-years-of-hip-hop-with-hollywood-immersive-exhibit/",
      },
      {
        label: "Artnet News",
        url: "https://news.artnet.com/art-world/immersive-experience-hip-hop-til-infinity-hall-des-lumieres-2335114",
      },
      {
        label: "USA Today",
        url: "https://www.usatoday.com/story/travel/2023/08/04/hip-hop-at-50-hall-des-lumieres/70514066007/",
      },
      {
        label: "Fast Company",
        url: "https://www.fastcompany.com/90925941/hall-des-lumieres-hip-hop-infinity",
      },
      {
        label: "Audacy/1010 Wins",
        url: "https://www.audacy.com/1010wins/news/local/immersive-experience-hip-hop-til-infinity-covers-5-decades",
      },
      {
        label: "Secret Los Angeles",
        url: "https://secretlosangeles.com/hip-hop-til-infinity-la-now-open/",
      },
    ]}
    videos={["Videos/INSTAREEL_HIPHOP_50.mp4", "Videos/HipHop2.mp4"]}
    photoFolder="HipHop"
  >
    Media brand Mass
    Appeal tapped CoC to develop “Hip-Hop 'Til Infinity,” an
    evocative digital installation celebrating 50 years of
    hip-hop. CoC was involved with procuring rare,
    never-before-seen artifacts for the exhibition and producing
    highly Instagrammable ‘surprise and delight’ props, taking
    guests on an immersive journey through hip-hop’s different
    eras and regions.<br />
    After launching the exhibition at Hall Des
    Lumières during New York City’s #HipHop50 celebrations in
    August 2023, the exhibition went bigger and better in Los
    Angeles with a four-month activation that kicked off just
    before the start of Grammy season in January 2024.<br />
    CoC helped
    curate artifacts for the museum, developed the design for and
    oversaw the buildout of the raw site, procuring vendors and
    overseeing buildout of new installations including a
    recreation of the infamous Death Row Records electric chair
    and Snoop Dogg's 'Doggy Den,' dedicated to the 30 year
    anniversary of Doggystyle. CoC also managed partnerships with
    Morrison Hotel Galleries and photographer Estevan Oriol to
    round out the exhibit.<br />
    In addition to ticket sales and social
    media buzz, the pop-up produced massive retail sales via the
    carefully merchandised gift shop.
  </CaseStudyPage>
);

export default HipHop;
