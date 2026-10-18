"use client";

import { useRef, useLayoutEffect } from "react";
import styled from "styled-components";
import { Heading } from "@/components/ui/Heading";
import { SizeIcon } from "@/components/ui/Icons";

import { container, sectionSpacing } from "@/styles/mixins";
import { bodyText } from "@/styles/typography";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import { worksProjects as projects } from "@/data/works";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Styled Components */

const WorksSection = styled.section`
  ${sectionSpacing("100px", "100px")}
  padding-left: 16px;
  padding-right: 16px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    ${sectionSpacing("60px", "60px")}
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    ${sectionSpacing("40px", "40px")}
  }
`;

const WorksContainer = styled.div`
  ${container}
  display: flex;
  flex-direction: column;
  gap: 64px;
`;

const IntroBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Description = styled.p`
  ${bodyText};
  max-width: 900px;
  color: ${COLORS.textMuted};
  margin: 0;
`;

const ProjectsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

const ProjectItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 24px;
  padding: 32px 0;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex-direction: column;
    gap: 16px;
    position: relative;
    padding: 24px 0;
    border-bottom: 1px solid ${COLORS.subtle};

    &:last-child {
      border-bottom: none;
    }
  }
`;

const DateBadge = styled.div`
  display: flex;
  align-items: center;
  background-color: ${COLORS.subtle};
  padding: 6px 10px;
  border-radius: 4px;
  gap: 90px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    position: absolute;
    top: 40px;
    left: 16px;
    z-index: 2;
    gap: 8px;
    background-color: ${COLORS.brandPink};
    backdrop-filter: none;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    justify-content: center;
    width: fit-content;
  }
`;

const Month = styled.span`
  color: ${COLORS.textPrimary};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  line-height: 24px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    color: ${COLORS.white};
  }
`;

const Year = styled.span`
  font-family: ${FONT.urbanist};
  color: ${COLORS.textPrimary};
  font-size: 16px;
  line-height: 24px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    color: ${COLORS.white};
  }
`;

const ProjectImage = styled.div`
  width: 363px;
  height: 238px;
  border: 4px solid ${COLORS.subtle};
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    border-radius: 8px;
    object-fit: cover;
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    width: 100%;
    height: 360px;
    border: none;
    border-radius: 12px;
    order: 1;
  }
`;

const ProjectInfo = styled.div`
  display: flex;
  gap: 24px;
  padding: 20px 0 36px;
  border-top: 1px solid ${COLORS.subtle};
  flex: 1;

  @media (max-width: ${BREAKPOINTS.md}px) {
    display: contents;
    padding: 0;
    border-top: none;
  }
`;

const InfoLeft = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  flex: 1;

  @media (max-width: ${BREAKPOINTS.md}px) {
    display: contents;
  }
`;

const InfoRight = styled.div`
  max-width: 338px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;

  @media (max-width: ${BREAKPOINTS.md}px) {
    max-width: 100%;
    order: 3;
    gap: 16px;
  }
`;

const ProjectTitle = styled.h3`
  font-family: ${FONT.helvetica};
  font-size: 36px;
  font-weight: 400;
  line-height: 44px;
  letter-spacing: -2px;
  text-transform: uppercase;
  color: ${COLORS.textPrimary};
  margin: 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 20px;
    line-height: 28px;
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    order: 2;
  }
`;

const SizeLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;

  font-family: ${FONT.urbanist};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.textPrimary};
  font-weight: 400;

  span {
    font-weight: 600;
    color: ${COLORS.textPrimary};
  }

  svg {
    flex-shrink: 0;
  }
`;

const ProjectDesc = styled.p`
  font-family: ${FONT.urbanist};
  font-size: 16px;
  line-height: 1.5;
  color: ${COLORS.textMuted};
  margin: 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 14px;
  }
`;

/* Uses shared .btn-pink--outline */
const ViewProjectButton = styled.button`
  &.btn-pink--outline {
    gap: 100px;
    align-self: flex-start;
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    &.btn-pink--outline {
      order: 4;
      width: 100%;
      justify-content: center;
      gap: 8px;
    }
  }
`;

/* Uses shared .btn-pink */
const ExploreButton = styled.button`
  &.btn-pink {
    padding: 12px 11px;
    gap: 16px;
    margin: 0 auto 0;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    &.btn-pink {
      width: 100%;
      justify-content: center;
    }
  }
`;

/* Component */

const Works = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(`(min-width: ${BREAKPOINTS.md + 1}px)`, () => {
        imageRefs.current.forEach((imgWrapper) => {
          if (!imgWrapper) return;
          const img = imgWrapper.querySelector("img");
          if (!img) return;
          gsap.set(img, { clipPath: "inset(0 100% 100% 0)", filter: "blur(8px)", scale: 1.2 });
          gsap.to(img, {
            clipPath: "inset(0 0% 0% 0%)", filter: "blur(0px)", scale: 1.1,
            duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: imgWrapper, start: "top 85%", toggleActions: "play none none reverse" },
          });
        });
      });

      mm.add(`(max-width: ${BREAKPOINTS.md}px)`, () => {
        imageRefs.current.forEach((imgWrapper) => {
          if (!imgWrapper) return;
          const img = imgWrapper.querySelector("img");
          if (!img) return;
          gsap.set(imgWrapper, { opacity: 0, y: 40 });
          gsap.to(imgWrapper, {
            opacity: 1, y: 0, duration: 1, ease: "power2.out",
            scrollTrigger: { trigger: imgWrapper, start: "top 90%", toggleActions: "play none none reverse" },
          });
          gsap.set(img, { yPercent: -10, scale: 1.2 });
          gsap.to(img, {
            yPercent: 10, ease: "none",
            scrollTrigger: { trigger: imgWrapper, start: "top bottom", end: "bottom top", scrub: 3 },
          });
        });
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <WorksSection ref={sectionRef}>
      <WorksContainer>
        <IntroBlock>
          <Heading>
            OUR <span className="highlightTxt">WORKS</span>
          </Heading>
          <Description>
            We take pride in delivering exceptional interior solutions tailored
            to each client&apos;s preferences. From luxurious residential
            interiors to functional office spaces.
          </Description>
        </IntroBlock>

        <ProjectsList>
          {projects.map((project, index) => (
            <ProjectItem key={project.id}>
              <DateBadge>
                <Month>{project.month}</Month>
                <Year>{project.year}</Year>
              </DateBadge>

              <ProjectImage ref={(el) => { imageRefs.current[index] = el; }}>
                <img src={project.image} alt={project.title} />
              </ProjectImage>

              <ProjectInfo>
                <InfoLeft>
                  <ProjectTitle dangerouslySetInnerHTML={{ __html: project.title }} />
                  <ViewProjectButton className="btn-pink btn-pink--outline">
                    View Project
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                      <path
                        d="M1 13.5L13.5 1M13.5 1H1M13.5 1V13.5"
                        stroke={COLORS.brandPink}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </ViewProjectButton>
                </InfoLeft>

                <InfoRight>
                  <SizeLabel>
                    <SizeIcon size={19} color={COLORS.brandPink} />
                    Size: <span>{project.size}</span>
                  </SizeLabel>
                  <ProjectDesc>{project.description}</ProjectDesc>
                </InfoRight>
              </ProjectInfo>
            </ProjectItem>
          ))}
        </ProjectsList>

        <ExploreButton className="btn-pink">
          Explore More
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M5.83331 14.1668L14.1666 5.8335M14.1666 5.8335H5.83331M14.1666 5.8335V14.1668"
              stroke="white"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </ExploreButton>
      </WorksContainer>
    </WorksSection>
  );
};

export default Works;