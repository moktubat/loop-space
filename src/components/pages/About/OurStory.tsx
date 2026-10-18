'use client';

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Heading } from "@/components/ui/Heading";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { Lead } from "@/components/ui/Lead";
import { BREAKPOINTS, COLORS, FONT } from "@/styles/variables";

import ourStory from "@/assets/ourStory.webp";
import Mission from "@/assets/mission.svg";
import Vision from "@/assets/vision.svg";

import Image from "next/image";
import styled from "styled-components";

gsap.registerPlugin(ScrollTrigger);

/* STYLES */

const StoryImage = styled.div`
  width: 100%;
  height: 500px;
  position: relative;
`;

const MissionVisionContainer = styled.div`
  display: flex;
  gap: 24px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex-direction: column;
  }
`;

const MVBlock = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== "bgColor",
})<{ bgColor: string }>`
  flex: 1;
  background: ${(p) => p.bgColor};
  padding: 24px;
  border: 1px solid ${COLORS.subtle};
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const IconWrapper = styled.div`
  background: ${COLORS.white};
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BlockTitle = styled.div`
  display: flex;
  align-items: end;
  gap: 20px;

  h3 {
    font-family: ${FONT.helvetica};
    font-size: 30px;
    font-weight: 400;
    line-height: 36px;
    letter-spacing: -0.6px;
    color: ${COLORS.white};
    margin-bottom: -5px;
  }
`;

const BlockDivider = styled.hr`
  border: 1px solid ${COLORS.subtleBorder};
`;

const BlockDescription = styled.p`
  font-family: ${FONT.urbanist};
  font-size: 20px;
  font-weight: 400;
  line-height: 28px;
  color: ${COLORS.white};
`;

/* COMPONENT */

const OurStory = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".intro-animate",
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.15,
          immediateRender: false,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
        }
      );

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, y: 80 },
          {
            opacity: 1, y: 0, duration: 1.2, ease: "power3.out", immediateRender: false,
            scrollTrigger: { trigger: imageRef.current, start: "top 85%", once: true },
          }
        );
      }

      gsap.fromTo(
        blocksRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out", immediateRender: false,
          scrollTrigger: { trigger: blocksRef.current[0], start: "top 80%", once: true },
        }
      );
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <Block $tone="light" ref={sectionRef}>
      <Inner>
        <Intro>
          <Heading className="intro-animate">
            Our <span className="highlightTxt">Story</span>
          </Heading>
          <Lead className="intro-animate">
            Founded in 2020, Loop Space was created with a passion for designing
            interiors that are both stylish and functional. We believe in
            blending innovation, elegance, and comfort to craft spaces that
            reflect individuality.
          </Lead>
        </Intro>

        <StoryImage ref={imageRef}>
          <Image src={ourStory} alt="Our Story" fill priority style={{ objectFit: "cover" }} />
        </StoryImage>

        <MissionVisionContainer>
          <MVBlock
            bgColor={COLORS.brandPink}
            ref={(el) => { blocksRef.current[0] = el; }}
          >
            <BlockTitle>
              <IconWrapper><Mission width={40} height={40} /></IconWrapper>
              <h3>OUR MISSION</h3>
            </BlockTitle>
            <BlockDivider />
            <BlockDescription>
              At Loop Space, we strive to create interiors that seamlessly blend
              style and functionality. Our goal is to transform spaces into
              personalized, inspiring environments.
            </BlockDescription>
          </MVBlock>

          <MVBlock
            bgColor={COLORS.accent}
            ref={(el) => { blocksRef.current[1] = el; }}
          >
            <BlockTitle>
              <IconWrapper><Vision width={40} height={40} /></IconWrapper>
              <h3>OUR VISION</h3>
            </BlockTitle>
            <BlockDivider />
            <BlockDescription>
              To redefine how people experience spaces—where innovation meets
              timeless elegance and every design empowers individuality.
            </BlockDescription>
          </MVBlock>
        </MissionVisionContainer>
      </Inner>
    </Block>
  );
};

export default OurStory;