import React from "react";
import CaseStudyPage from "../CaseStudy/CaseStudyPage";

const Accenture = () => (
  <CaseStudyPage
    title="Ideas For Change"
    heroImage="Accenture/acc260.png"
    details={[
      { label: "Client", value: "Accenture" },
      { label: "Role", value: "Design, Build, Project Management, Technical Integration, Maintenance Plan" },
      { label: "Location", value: "1 Manhattan West, New York City" },
      { label: "Agency", value: "Chane of Command and Landor & Fitch" },
      { label: "Duration", value: "Permanent Installation" },
      { label: "Audience", value: "Corporate; Staff, Clients & Partners" },
    ]}
    pressLinks={[
      {
        label: "Accenture",
        url: "https://www.accenture.com/us-en/about/company/building-ideas-change",
      },
    ]}
    videos={["Videos/Accenture_Ideas_For_Change.mp4"]}
    photoFolder="Accenture"
    /* Original photo order. Uncomment to use it instead of photoFolder.
    photos={[
      "Accenture/acc243.png",
      "Accenture/acc244.png",
      "Accenture/acc245.png",
      "Accenture/acc246.png",
      "Accenture/acc248.png",
      "Accenture/acc249.png",
      "Accenture/acc251.png",
      "Accenture/acc250.png",
      "Accenture/acc252.png",
      "Accenture/acc253.png",
      "Accenture/acc254.png",
      "Accenture/acc255.png",
      "Accenture/acc256.png",
      "Accenture/acc259.png",
      "Accenture/acc257.png",
      "Accenture/acc260.png",
      "Accenture/acc261.png",
      "Accenture/acc263.png",
      "Accenture/acc264.png",
      "Accenture/acc265.png",
    ]}
    */
  >
    Coming out of the
    pandemic, IT services and consulting firm Accenture & their
    Creative Agency Landor & Fitchh, tapped CoC for the launch of
    an innovative art installation experience at its new U.S.
    innovation hub in New York City, aimed at encouraging
    collaboration and incentivizing workers to return to the
    office.<br />
    The project, dubbed “Building Ideas For Change,”
    utilized cutting-edge design and technology in creating an
    interactive sculpture that allows guests to leave ideas that
    can then be tracked in the installation as they blossom into
    reality. Initially tapped as a design consultant, CoC was
    ultimately also responsible for the build, technical
    integration, install and maintenance plan of the structure.
  </CaseStudyPage>
);

export default Accenture;
