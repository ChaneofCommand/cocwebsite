import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const CrimeCon = () => (
  <CaseStudyPage
    title={<>Crime Con Austin 2021<br />Crime Con Las Vegas 2022</>}
    heroImage="CrimeCon/CC1.jpg"
    details={[
      { label: "Client", value: "Crime Con" },
      { label: "Role", value: "Registration, Talent Wrangling, Special Event Planning" },
      { label: "Location", value: "Austin, TX & Las Vegas, NV" },
      { label: "Agency", value: "The Syndicate" },
      { label: "Duration", value: "3 Days" },
      { label: "Audience", value: "General Public; True Crime Fans" },
      { label: "Talent", value: "Nancy Grace, Dr. Phil, Don’t F*ck With Cats cast and many more" },
    ]}
    pressLinks={[
      {
        label: "People.com",
        url: "https://people.com/human-interest/100-reasons-to-love-america-2018/",
      },
      {
        label: "Variety 2024",
        url: "https://variety.com/2024/tv/news/crimecon-2024-clue-awards-submissions-1235906720/",
      },
      {
        label: "Variety 2022",
        url: "https://variety.com/2022/awards/news/dan-abrams-clue-awards-1235236457/",
      },
      {
        label: "AETV",
        url: "https://www.aetv.com/real-crime/theres-a-crimecon-who-knew",
      },
      {
        label: "The SYN",
        url: "https://www.thesyn.com/case-studies/crime-con-2022-vegas",
      },
    ]}
    videos={["Videos/CrimeCon.mp4"]}
    photoFolder="CrimeCon"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "CrimeCon/652f0c9444b989ede36a11a1_highres_MUN6126-p-500.jpg",
      "CrimeCon/652f0c9467a32b3750a12ac6_highres_MUN6651-p-500.jpg",
      "CrimeCon/652f0c9467a32b3750a12adc_highres_MUN6138-p-500.jpg",
      "CrimeCon/652f0c94845e49c7544be29e_highres_MB0290-p-500.jpg",
      "CrimeCon/652f0c9485906dcdcf3e0c89_IMG_1696-p-500.jpg",
      "CrimeCon/652f0c952912327908bd50df_Foster+-+CrimeCon2022-38+Sean+Foster-p-500.jpg",
      "CrimeCon/652f0c94e31bdfd1a1d33e40_highres_MUN6094-p-500.jpg",
      "CrimeCon/CC1.jpg",
      "CrimeCon/652f0c9592ecc4e7deae00cf_highres_MB2042-p-500.jpg",
      "CrimeCon/Foster+-+CrimeCon2022-07+Sean+Foster-1920w.webp",
      "CrimeCon/Foster+-+CrimeCon2022-37+Sean+Foster-1920w.webp",
      "CrimeCon/Foster+-+CrimeCon2022-44+Sean+Foster-3236be58-1920w.webp",
      "CrimeCon/IMG_1247-1920w.webp",
      "CrimeCon/IMG_1264-1920w.webp",
      "CrimeCon/highres_MB0886-1920w.webp",
      "CrimeCon/highres_MB0974-1920w.webp",
      "CrimeCon/highres_MB0347-1920w.webp",
      "CrimeCon/IMG_1692-1920w.webp",
      "CrimeCon/highres_MB0697-1920w.webp",
      "CrimeCon/highres_MB0656-1920w.webp",
      "CrimeCon/highres_MB2042-1920w.webp",
      "CrimeCon/highres_MB2143-1920w.webp",
      "CrimeCon/highres_MB1148-1920w.webp",
      "CrimeCon/highres_MB1138-1920w.webp",
      "CrimeCon/highres_MB1213-1920w.webp",
      "CrimeCon/highres_MB1413-1920w.webp",
      "CrimeCon/highres_NJP4412-1920w.webp",
      "CrimeCon/highres_MUN7464-6fc3e07e-1920w.webp",
    ]}
    */
  >
    After a year off for the pandemic, Crime Con were ready to come back bigger than ever — and with more attendees and new compliance standards, that meant more than doubling their previous footprint.<br />
    CoC managed advance and on-site Guest Registration, the festival's C19 Compliance Plan, and various sponsors in the Partnership Village, which included a “Podcast Alley,“and various build-outs and activations.  On Site CoC also manage various VIP events, helped wrangle the festival's largest talent roster to date, and assisted with stage management and show calling some of the panels.
  </CaseStudyPage>
);

export default CrimeCon;
