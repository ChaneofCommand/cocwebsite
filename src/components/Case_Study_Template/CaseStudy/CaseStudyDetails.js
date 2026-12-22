import React from "react";
import { DataContainer, DataDiv, BoldH1, DataH1 } from "../Case_Study_Template";

/**
 * The CLIENT / LOCATION / AGENCY ... grid at the top of a case study.
 * details: [{ label: "Client", value: "Kith" }, ...]
 * value can be plain text or JSX (e.g. <>Line one<br />Line two</>).
 */
const CaseStudyDetails = ({ details = [] }) => (
  <DataContainer>
    {details.map(({ label, value }) => (
      <DataDiv key={label}>
        <BoldH1>{label.toUpperCase()}:</BoldH1>
        <DataH1>{value}</DataH1>
      </DataDiv>
    ))}
  </DataContainer>
);

export default CaseStudyDetails;
