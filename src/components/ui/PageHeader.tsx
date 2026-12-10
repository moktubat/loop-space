"use client";

import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import Image, { StaticImageData } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { BREAKPOINTS } from "@/styles/variables";
import { FONT, COLORS, SIZING } from "@/styles/variables";

gsap.registerPlugin(ScrollTrigger);

/* Styled Components */

const HeaderSection = styled.section`
  width: 100%;
  padding: 60px 16px 100px 16px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 40px 16px 60px 16px;
  }
`;

const HeaderContainer = styled.div`
  max-width: ${SIZING.maxWidth};
  margin: 0 auto;

  display: flex;
  gap: 24px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex-direction: column;
    gap: 40px;
  }
`;

const Column = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const IntroBlock = styled.div`
  display: flex;
  gap: 32px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const IntroText = styled.p`
  flex: 1;
  color: ${COLORS.textMuted};
  font-family: ${FONT.urbanist};
  font-size: 20px;
  line-height: 28px;
  margin-bottom: -60px;
  align-self: flex-end;

  @media (max-width: ${BREAKPOINTS.md}px) {
    margin-bottom: 0;
    align-self: flex-start;
  }
`;

const ImageInner = styled.div`
  position: absolute;
  inset: 0;
`;

const IntroImage = styled.div`
  flex: 1;
  width: 260px;
  height: 393px;
  position: relative;
  will-change: transform;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex: none;
    width: 100%;
    height: 360px;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    height: 300px;
  }
`;

/* Single <h1>; both visual lines render as block spans inside it. */
const HeadingGroup = styled.h1`
  margin: 0;
  font-weight: 400;
  margin-top: auto;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
`;

const HeroHeading = styled.span`
  display: block;
  margin: 0;
  color: ${COLORS.textPrimary};
  font-family: ${FONT.helvetica};
  text-align: right;

  font-size: clamp(80px, 11vw, 160px);
  line-height: 0.7;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  margin-right: clamp(0px, 4vw, 60px);

  @media (max-width: ${BREAKPOINTS.md}px) {
    font-size: clamp(64px, 14vw, 120px);
    margin-right: 0;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: clamp(52px, 17vw, 80px);
  }
`;

const Line2 = styled(HeroHeading)`
  margin-top: 32px;
  color: ${COLORS.lightGray};
  background: #5A378F;
  padding: 14px 14px 20px 6px;
  width: fit-content;
  margin-left: auto;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    margin-top: 20px;
  }
`;

const ImageColumn = styled.div`
  flex: 1;
  min-width: 0;
  justify-content: flex-end;
  display: flex;
  gap: 24px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    justify-content: space-between;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    flex-direction: column;
  }
`;

const TallImage = styled.div`
  flex: 1 1 0;
  align-self: flex-start;
  min-width: 0;
  max-width: 312px;
  height: auto;
  aspect-ratio: 312 / 784;
  position: relative;
  will-change: transform;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex: none;
    aspect-ratio: auto;
    max-width: none;
    height: 600px;
    width: 48%;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    width: 100%;
    height: 400px;
  }
`;

const MediumImage = styled.div`
  flex: 1 1 0;
  align-self: flex-start;
  min-width: 0;
  max-width: 312px;
  height: auto;
  aspect-ratio: 312 / 628;
  position: relative;
  will-change: transform;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex: none;
    aspect-ratio: auto;
    max-width: none;
    height: 500px;
    width: 48%;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    width: 100%;
    height: 360px;
  }
`;

/* Component Props */

interface PageHeaderProps {
  introText: string;
  introImage: StaticImageData;
  headingLine1: string;
  headingLine2: string;
  rightTallImage: StaticImageData;
  rightMediumImage: StaticImageData;
}

/* Component */

const PageHeader = ({
  introText,
  introImage,
  headingLine1,
  headingLine2,
  rightTallImage,
  rightMediumImage,
}: PageHeaderProps) => {
  const sectionRef = useRef(null);
  const parallax1 = useRef(null);
  const parallax2 = useRef(null);
  const parallax3 = useRef(null);

  // useLayoutEffect: set the start state before the browser paints the
  // hydrated tree, so the header never flashes.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fades = gsap.utils.toArray<HTMLElement>(".fade-up");
        const parallaxEls = [parallax2.current, parallax3.current];

        // Parallax layers already own the `y` transform — fade those by opacity
        // only, so the two tweens never fight over the same property.
        fades.forEach((el, i) => {
          const isParallax = parallaxEls.includes(el as never);
          gsap.fromTo(
            el,
            isParallax ? { opacity: 0 } : { opacity: 0, y: 40 },
            {
              opacity: 1,
              ...(isParallax ? {} : { y: 0 }),
              duration: 1.1,
              delay: i * 0.12,
              ease: "power3.out",
            }
          );
        });

        const layers = [
          { ref: parallax1, y: -30, smooth: 1.5 },
          { ref: parallax2, y: -80, smooth: 1 },
          { ref: parallax3, y: -140, smooth: 0.8 },
        ];

        layers.forEach((layer) =>
          gsap.fromTo(
            layer.ref.current,
            { y: 0 },
            {
              y: layer.y,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: layer.smooth,
              },
            }
          )
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <HeaderSection ref={sectionRef}>
      <HeaderContainer>

        <Column>
          <IntroBlock>
            <IntroText className="fade-up">{introText}</IntroText>

            <IntroImage ref={parallax1}>
              <ImageInner className="fade-up">
                <Image src={introImage} alt="" fill style={{ objectFit: "cover" }} />
              </ImageInner>
            </IntroImage>
          </IntroBlock>

          <HeadingGroup>
            <HeroHeading className="fade-up">{headingLine1}</HeroHeading>{" "}
            <Line2 className="fade-up">{headingLine2}</Line2>
          </HeadingGroup>
        </Column>

        <ImageColumn>
          <TallImage ref={parallax2} className="fade-up">
            <Image src={rightTallImage} alt="Header" fill style={{ objectFit: "cover" }} />
          </TallImage>

          <MediumImage ref={parallax3} className="fade-up">
            <Image src={rightMediumImage} alt="Header" fill style={{ objectFit: "cover" }} />
          </MediumImage>
        </ImageColumn>

      </HeaderContainer>
    </HeaderSection>
  );
};

export default PageHeader;
