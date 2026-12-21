import React from "react";
import LoadFromTop from "../../../Hooks/LoadFromTop";
import {
  Heading,
  Underline,
  Column1,
  Column2,
  Column3,
  Subtitle2,
  AboutWrapper,
  AboutWrapper2,
  ColumnA1,
  ColumnA2,
  ColumnA2B,
  ColumnA3,
} from "../Case_Study_Template";
import { PageWrapper, HeroSection } from "./CaseStudyPage.styles";
import useFirebaseUrls from "./useFirebaseUrls";
import CaseStudyDetails from "./CaseStudyDetails";
import PressLinkList from "./PressLinkList";
import VideoSection from "./VideoSection";
import PhotoGallery from "./PhotoGallery";

/**
 * A complete case study page. Every case study passes its own content:
 *
 *   <CaseStudyPage
 *     title="Merry Kithmas"
 *     heroImage="KITH/KITH1.jpg"                   // background behind the text
 *     details={[{ label: "Client", value: "KITH" }]}
 *     pressLinks={[{ label: "Hypebeast", url: "https://..." }]}   // optional
 *     videos={["Videos/KITH/kith1.mp4"]}           // optional
 *     photos={["KITH/KITH1.jpg", "KITH/KITH2.jpg"]}
 *   >
 *     Description text goes here.
 *   </CaseStudyPage>
 *
 * All image and video paths are Firebase Storage paths.
 */
const CaseStudyPage = ({
  title,
  heroImage,
  details = [],
  pressLinks = [],
  videos = [],
  photos = [],
  children,
}) => {
  const [heroUrl] = useFirebaseUrls(heroImage ? [heroImage] : []);
  const heroStyle = heroUrl
    ? { backgroundImage: `url(${heroUrl})`, backgroundSize: "cover" }
    : undefined;

  return (
    <PageWrapper>
      <AboutWrapper id="one">
        <ColumnA1 />
        <ColumnA2>
          <HeroSection style={heroStyle}>
            <Column1 />
            <Column2>
              <Heading>{title}</Heading>
              <Underline />
              <CaseStudyDetails details={details} />
              <Subtitle2>{children}</Subtitle2>
              <PressLinkList links={pressLinks} />
              <VideoSection videos={videos} />
            </Column2>
            <Column3 />
          </HeroSection>
        </ColumnA2>
        <ColumnA3 />
      </AboutWrapper>

      <AboutWrapper2 id="two">
        <ColumnA1 />
        <ColumnA2B>
          <PhotoGallery
            photos={photos}
            title={typeof title === "string" ? title : "Case study"}
          />
        </ColumnA2B>
        <ColumnA3 />
      </AboutWrapper2>
      <LoadFromTop />
    </PageWrapper>
  );
};

export default CaseStudyPage;
