import styled from "styled-components";

// Outer page wrapper (formerly Case_Study_Images/BOP_PHOTOS.js).
export const PageWrapper = styled.div`
  width: 100%;
  margin-bottom: 4%;
  padding-bottom:3%;
  
  margin-top:-3%;
  height:auto @media screen and (max-width: 1000px) {
  }
  @media screen and (max-width: 768px) {
    margin-top:0;
   
  }
  @media screen and (max-width: 420px) {
  }
`;

// Top section; shows the hero image behind the text (formerly Case_Study_Images/AMAZON_PHOTOS.js).
export const HeroSection = styled.div`
  background-image: url('');
  background-repeat: no-repeat;
  background-size: cover;
  margin-bottom:0%;
  display: grid;
  grid-auto-columns: 6.7% 86.6% 6.7%;
  grid-template-areas:  'col1A col2A col3A';
  z-index: 1;
  height:auto
  width: 100%;
  box-sizing:border-box;
  padding-top:5%;
  padding-bottom:5%;
  @media screen and (max-width: 768px) {
  padding-top:7%;
  padding-bottom:7%;
  margin-bottom:3%;
  }

  @media screen and (max-width:500px){
    grid-auto-columns: 100%;
    grid-template-areas:  ' col2A ';
    padding: 2.5rem 0.75rem; /* keeps the hero image visible around the text */
  }
  @media screen and (max-width: 420px) {
    margin-bottom:3%;
    }
`;