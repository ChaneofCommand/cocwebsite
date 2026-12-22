import styled from "styled-components";

export const DescriptionText = styled.div`
  max-width: 68ch; /* keeps lines short enough to follow on wide screens */
  margin: clamp(1rem, 3vh, 1.5rem) 0 clamp(1.5rem, 4vh, 2.5rem) 0;
  font-family: 'Open Sans', sans-serif;
  font-size: clamp(1rem, 0.9rem + 0.4vw, 1.1875rem); /* Fluid: 16px - 19px */
  line-height: 1.7;
  overflow-wrap: break-word;

  p {
    margin: 0;
    text-wrap: pretty; /* avoids a single word on the last line */
  }

  p + p {
    margin-top: 1.1em;
  }

  @media screen and (max-width: 31.25rem) { /* 500px */
    line-height: 1.6;
  }
`;
