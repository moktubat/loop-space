"use client";

import { useRef, useLayoutEffect } from "react";
import styled from "styled-components";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

import { container, sectionSpacing } from "@/styles/mixins";
import { bodyText } from "@/styles/typography";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";

import { Heading } from "@/components/ui/Heading";
import { PlusIcon } from "@/components/ui/Icons";
import {
  processSteps as steps,
  processLayout as layout,
  processStepMap as stepMap,
  processAnimationDirection as animationDirection,
} from "@/data/process";

gsap.registerPlugin(ScrollTrigger);

/* ---------------- Styled Components ---------------- */

const ProcessSection = styled.section`
  ${sectionSpacing("100px", "100px")}
  background: ${COLORS.bgDark};
  padding: 100px 16px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    padding-top: 60px;
    padding-bottom: 60px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding-top: 40px;
    padding-bottom: 40px;
  }
`;

const ProcessContainer = styled.div`
  ${container}
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

const IntroBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Description = styled.p`
  ${bodyText};
  max-width: 900px;
  color: ${COLORS.textMuted};
  margin: 0;
`;

const ProcessGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);

  @media (max-width: ${BREAKPOINTS.md}px) {
    display: none;
  }
`;

const MobileProcessGrid = styled.div`
  display: none;
  width: 100%;
  flex-direction: column;
  gap: 32px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    display: flex;
  }
`;

const MobileStepWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const GridItem = styled.div`
  position: relative;
  aspect-ratio: 1 / 1;
  overflow: hidden;

  @media (max-width: ${BREAKPOINTS.md}px) {
    aspect-ratio: 4 / 3;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  will-change: clip-path, filter;
`;

const InfoWrapper = styled.div`
  padding: 24px;
  background: ${COLORS.surfaceDark2};
  border: 1px solid rgba(255, 255, 255, 0.1);
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: ${COLORS.surfaceDark3};
  }
`;

const StepNumber = styled.span`
  font-family: ${FONT.urbanist};
  font-size: 24px;
  font-weight: 600;
  color: ${COLORS.white};

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 20px;
  }
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StepTitle = styled.h3`
  font-family: ${FONT.helvetica};
  font-size: 24px;
  font-weight: 400;
  text-transform: uppercase;
  color: ${COLORS.white};
  margin: 0;
  letter-spacing: -0.48px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 20px;
  }
`;

const StepDesc = styled.p`
  font-family: ${FONT.urbanist};
  font-size: 16px;
  color: ${COLORS.textMuted};
  margin: 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 14px;
  }
`;

const CornerIcon = styled.div`
  position: absolute;
  bottom: -27px;
  right: -27px;
  width: 54px;
  height: 54px;
  pointer-events: none;
  z-index: 1;

  svg {
    width: 100%;
    height: 100%;
  }
`;

/* ---------------- Component ---------------- */

const Process = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const heading = sectionRef.current?.querySelector(".process-heading");
      const desc = sectionRef.current?.querySelector(".process-desc");

      mm.add(`(min-width: ${BREAKPOINTS.md + 1}px)`, () => {
        if (heading) gsap.set(heading, { opacity: 0, y: 50 });
        if (desc) gsap.set(desc, { opacity: 0, y: 30 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        if (heading) tl.to(heading, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
        if (desc) tl.to(desc, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, "-=0.3");

        imageRefs.current.forEach((img, i) => {
          if (!img || layout[i] !== "image") return;
          const dir = animationDirection[i];
          gsap.set(img, {
            clipPath: dir === "rtl" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
            filter: "blur(10px)",
          });
        });
      });

      mm.add(`(max-width: ${BREAKPOINTS.md}px)`, () => {
        if (heading && desc) {
          gsap.set([heading, desc], { opacity: 0, y: 30 });
          gsap.to([heading, desc], {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.2, ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none reverse" },
          });
        }

        const mobileImages = sectionRef.current?.querySelectorAll(".mobile-process-image");
        if (mobileImages) {
          mobileImages.forEach((wrapper) => {
            gsap.set(wrapper, { opacity: 0, y: 40 });
            gsap.to(wrapper, {
              opacity: 1, y: 0, duration: 1.2, ease: "power2.out",
              scrollTrigger: { trigger: wrapper, start: "top 85%", toggleActions: "play none none reverse" },
            });

            const innerImg = wrapper.querySelector("img");
            if (innerImg) {
              gsap.set(innerImg, { yPercent: -8, scale: 1.15 });
              gsap.to(innerImg, {
                yPercent: 8, scale: 1.15, ease: "none",
                scrollTrigger: { trigger: wrapper, start: "top bottom", end: "bottom top", scrub: 3 },
              });
            }
          });
        }
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  const revealImage = (textIndex: number) => {
    const stepIndex = stepMap[textIndex];
    const imageIndex = layout.findIndex((t, i) => t === "image" && stepMap[i] === stepIndex);
    if (imageIndex === -1) return;
    const img = imageRefs.current[imageIndex];
    if (!img) return;
    gsap.to(img, { clipPath: "inset(0 0% 0 0%)", filter: "blur(0px)", duration: 0.8, ease: "power3.out" });
  };

  const hideImage = (textIndex: number) => {
    const stepIndex = stepMap[textIndex];
    const imageIndex = layout.findIndex((t, i) => t === "image" && stepMap[i] === stepIndex);
    if (imageIndex === -1) return;
    const img = imageRefs.current[imageIndex];
    if (!img) return;
    const dir = animationDirection[imageIndex];
    gsap.to(img, { clipPath: dir === "rtl" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)", filter: "blur(10px)", duration: 0.8, ease: "power3.in" });
  };

  return (
    <ProcessSection ref={sectionRef}>
      <ProcessContainer>
        <IntroBlock>
          <Heading className="process-heading" color={COLORS.white}>
            Design <span className="highlightTxt">Process</span>
          </Heading>
          <Description className="process-desc">
            Our structured design process ensures a seamless experience from
            concept to completion. We begin with a consultation to understand
            your vision.
          </Description>
        </IntroBlock>

        {/* DESKTOP GRID */}
        <ProcessGrid>
          {layout.map((item, index) => {
            const step = steps[stepMap[index]];
            return (
              <div key={index} style={{ position: "relative" }}>
                {[0, 1, 2, 4, 5, 6].includes(index) && (
                  <CornerIcon>
                    <PlusIcon size={24} color={COLORS.white} />
                  </CornerIcon>
                )}

                <GridItem>
                  {item === "image" ? (
                    <ImageWrapper ref={(el) => { imageRefs.current[index] = el; }}>
                      <Image src={step.image} alt={step.title} fill style={{ objectFit: "cover" }} />
                    </ImageWrapper>
                  ) : (
                    <InfoWrapper
                      onMouseEnter={() => revealImage(index)}
                      onMouseLeave={() => hideImage(index)}
                    >
                      <StepNumber>{step.number}</StepNumber>
                      <TextContainer>
                        <StepTitle>{step.title}</StepTitle>
                        <StepDesc>{step.description}</StepDesc>
                      </TextContainer>
                    </InfoWrapper>
                  )}
                </GridItem>
              </div>
            );
          })}
        </ProcessGrid>

        {/* MOBILE GRID */}
        <MobileProcessGrid>
          {steps.map((step) => (
            <MobileStepWrapper key={step.id}>
              <GridItem>
                <ImageWrapper className="mobile-process-image">
                  <Image src={step.image} alt={step.title} fill style={{ objectFit: "cover" }} />
                </ImageWrapper>
              </GridItem>
              <GridItem>
                <InfoWrapper>
                  <StepNumber>{step.number}</StepNumber>
                  <TextContainer>
                    <StepTitle>{step.title}</StepTitle>
                    <StepDesc>{step.description}</StepDesc>
                  </TextContainer>
                </InfoWrapper>
              </GridItem>
            </MobileStepWrapper>
          ))}
        </MobileProcessGrid>
      </ProcessContainer>
    </ProcessSection>
  );
};

export default Process;