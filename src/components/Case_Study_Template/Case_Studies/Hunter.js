import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Hunter = () => (
  <CaseStudyPage
    title="Hunter Holiday x Nordstrom"
    heroImage="Hunter/HUNTER13.jpg"
    details={[
      { label: "Client", value: "HUNTER" },
      { label: "Location", value: "Nordstrom (36 Stores nationwide)" },
      { label: "Agency", value: "Chane of Command" },
      { label: "Duration", value: "3 months" },
      { label: "Audience", value: "General Public & one VIP event" },
      { label: "Talent", value: "Local artisans for shoe custimization station" },
    ]}
    photoFolder="Hunter"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "Hunter/HUNTER1.JPG",
      "Hunter/HUNTER10.jpg",
      "Hunter/HUNTER11.jpg",
      "Hunter/HUNTER12.jpg",
      "Hunter/HUNTER13.jpg",
      "Hunter/HUNTER14.jpg",
      "Hunter/HUNTER15.jpg",
      "Hunter/HUNTER16.jpg",
      "Hunter/HUNTER17.jpg",
      "Hunter/HUNTER18.jpg",
      "Hunter/HUNTER19.jpg",
      "Hunter/HUNTER2.JPG",
      "Hunter/HUNTER3.JPG",
      "Hunter/HUNTER4.JPG",
      "Hunter/HUNTER20.jpg",
      "Hunter/HUNTER5.JPG",
      "Hunter/HUNTER6.JPG",
      "Hunter/HUNTER7.jpg",
      "Hunter/HUNTER8.jpg",
      "Hunter/HUNTER9.jpg",
    ]}
    */
  >
    In celebration of
    their Autumn/Winter 2022 line, World of Hunter (Sandra
    Romboli, Global Design Director's first line with the brand in
    the role) CoC managed a partnership with the brand and
    Nordstrom to pop-up in 36 stores nationwide, creating an
    engaging and exciting experience for customers during peak
    season, November 2022 through January 2023.<br />
    Retail displays
    were customized to hIghlight the brand's signature
    red/white/black stripe and textiles from the brand's products
    (rubber, sherpa, puffer, cording & ropes) throughout. An
    interactive photo moment highlighting the brand's
    personalization campaign was an audience favorite.<br />
    CoC also
    managed an amplified pop-up including a boot customization
    station and custom catering for A Night at Nordstrom (the
    store's annual VIP event) and four weekends leading up to the
    holiday at the NYC flagship store.
  </CaseStudyPage>
);

export default Hunter;
