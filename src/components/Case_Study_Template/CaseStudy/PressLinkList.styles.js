import styled from "styled-components";

export const PressSection = styled.section`
  width: 100%;
  margin-bottom: clamp(1rem, 3vh, 2rem);
  font-family: 'Open Sans', sans-serif;
`;

export const PressHeading = styled.h2`
  margin: 0 0 clamp(0.75rem, 2vh, 1rem) 0;
  font-size: clamp(1rem, 2.5vw, 1.375rem); /* matches the CLIENT / LOCATION labels */
  font-weight: bold;
  line-height: 1.3;
`;

// Two columns on desktop, one on phones.
export const PressList = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: clamp(1.5rem, 4vw, 3rem);
  margin: 0;
  padding: 0;
  list-style: none;

  @media screen and (max-width: 48rem) { /* 768px */
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const PressItem = styled.li`
  border-top: 1px solid black;
  border-bottom: 1px solid black;
  margin-top: -1px; /* overlap neighbouring rows so dividers stay 1px */
`;

export const PressLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  height: 100%;
  min-height: 3rem;
  padding: 0.75rem 0.25rem;
  box-sizing: border-box;
  color: black;
  font-size: clamp(1rem, 2.2vw, 1.25rem);
  line-height: 1.3;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: background-color 0.2s ease-in-out;

  svg {
    flex-shrink: 0;
    transition: transform 0.2s ease-in-out;
  }

  &:hover {
    background-color: rgba(0, 0, 0, 0.06);
  }

  &:hover svg {
    transform: translate(0.125rem, -0.125rem);
  }

  &:focus-visible {
    outline: 0.125rem solid black;
    outline-offset: 0.125rem;
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    svg {
      transition: none;
    }
  }
`;
