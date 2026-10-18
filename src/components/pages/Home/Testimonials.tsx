"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import styled from "styled-components";
import Image from "next/image";
import gsap from "gsap";

import { BREAKPOINTS } from "@/styles/variables";
import { COLORS, FONT } from "@/styles/variables";
import { container } from "@/styles/mixins";

import { Heading } from "@/components/ui/Heading";
import { ChevronLeft, ChevronRight } from "@/components/ui/Icons";
import { testimonials } from "@/data/testimonials";

/* Styled Components */

const TestimonialsSection = styled.section`
  background: ${COLORS.white};
  padding: 100px 16px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    padding: 60px 16px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 40px 16px;
  }
`;

const TestimonialsContainer = styled.div`
  ${container}
  display: flex;
  flex-direction: column;
  gap: 64px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    gap: 48px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    gap: 32px;
  }
`;

const IntroBlock = styled.div`
  display: flex;
  flex-direction: column;
`;

const Viewport = styled.div`
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
`;

const Track = styled.div`
  display: flex;
  gap: 24px;
  will-change: transform;
`;

const Item = styled.div`
  flex: 0 0 calc(50% - 12px);
  background: ${COLORS.surfaceLight};
  border: 1px solid ${COLORS.subtle};
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    flex: 0 0 100%;
    padding: 20px;
  }
`;

const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Title = styled.h3`
  color: ${COLORS.textPrimary};
  font-family: ${FONT.urbanist};
  font-size: 30px;
  font-weight: 600;
  line-height: 36px;
  margin: 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 24px;
    line-height: 30px;
  }
`;

const Review = styled.p`
  color: ${COLORS.textMuted};
  font-family: ${FONT.urbanist};
  font-size: 20px;
  line-height: 28px;
  margin: 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 16px;
    line-height: 24px;
  }
`;

const Divider = styled.hr`
  border: 0;
  border-top: 1px solid ${COLORS.subtle};
  margin: 24px 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    margin: 16px 0;
  }
`;

const ReviewerRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
`;

const ReviewerLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const ReviewerImage = styled(Image)`
  border-radius: 50%;
  object-fit: cover;
`;

const ReviewerInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const ReviewerName = styled.span`
  color: ${COLORS.textPrimary};
  font-family: ${FONT.urbanist};
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 18px;
    line-height: 24px;
  }
`;

const ReviewerDesignation = styled.span`
  color: ${COLORS.textMuted};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
`;

const LogoWrapper = styled.div`
  img {
    width: 140px !important;
    height: 42px !important;
    object-fit: contain;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    img {
      width: 110px !important;
      height: 33px !important;
    }
  }
`;

const ArrowWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: -20px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    margin-top: -12px;
  }
`;

const ArrowButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  width: 44px;
  height: 44px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  svg rect.bg {
    fill: white;
    transition: fill 0.25s ease;
  }
  svg rect.border {
    stroke: ${COLORS.brandPink};
    transition: stroke 0.25s ease;
  }
  svg path.arrow {
    fill: ${COLORS.brandPink};
    transition: fill 0.25s ease;
  }

  &:hover svg rect.bg {
    fill: ${COLORS.brandPink};
  }
  &:hover svg path.arrow {
    fill: white;
  }
`;

/* Component */

const Testimonials = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const total = testimonials.length;
  const indexRef = useRef(total);

  const looped = useMemo(
    () => [...testimonials, ...testimonials, ...testimonials],
    []
  );

  const [index, setIndex] = useState(total);
  const [isBusy, setIsBusy] = useState(false);

  const slideTo = (i: number, duration = 0.5) => {
    if (!trackRef.current) return;
    const item = trackRef.current.children[0] as HTMLElement;
    if (!item) return;
    const move = item.offsetWidth + 24;

    gsap.to(trackRef.current, {
      x: -i * move,
      duration,
      ease: "power2.inOut",
      onComplete: () => {
        setIsBusy(false);
        if (i >= total * 2) {
          const reset = i - total;
          setIndex(reset);
          indexRef.current = reset;
          gsap.set(trackRef.current, { x: -reset * move });
        }
        if (i < total) {
          const reset = i + total;
          setIndex(reset);
          indexRef.current = reset;
          gsap.set(trackRef.current, { x: -reset * move });
        }
      },
    });
  };

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    requestAnimationFrame(() => slideTo(index, 0));

    const handleResize = () => {
      if (!trackRef.current) return;
      const item = trackRef.current.children[0] as HTMLElement;
      if (!item) return;
      const move = item.offsetWidth + 24;
      gsap.killTweensOf(trackRef.current);
      gsap.set(trackRef.current, { x: -indexRef.current * move });
      setIsBusy(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = () => {
    if (isBusy) return;
    setIsBusy(true);
    const newIndex = index + 1;
    setIndex(newIndex);
    slideTo(newIndex);
  };

  const prev = () => {
    if (isBusy) return;
    setIsBusy(true);
    const newIndex = index - 1;
    setIndex(newIndex);
    slideTo(newIndex);
  };

  return (
    <TestimonialsSection>
      <TestimonialsContainer>
        <IntroBlock>
          <Heading>
            Client <span className="highlightTxt">Voices</span>
          </Heading>
        </IntroBlock>

        <Viewport>
          <Track ref={trackRef}>
            {looped.map((t, i) => (
              <Item key={i}>
                <TextWrapper>
                  <Title>{t.title}</Title>
                  <Review>{t.review}</Review>
                </TextWrapper>

                <Divider />

                <ReviewerRow>
                  <ReviewerLeft>
                    <ReviewerImage src={t.image} alt={t.reviewer} width={60} height={60} />
                    <ReviewerInfo>
                      <ReviewerName>{t.reviewer}</ReviewerName>
                      <ReviewerDesignation>{t.designation}</ReviewerDesignation>
                    </ReviewerInfo>
                  </ReviewerLeft>

                  <LogoWrapper>
                    <Image src={t.companyLogo} alt="Company Logo" width={140} height={42} />
                  </LogoWrapper>
                </ReviewerRow>
              </Item>
            ))}
          </Track>
        </Viewport>

        <ArrowWrapper>
          <ArrowButton onClick={prev} aria-label="Previous">
            <ChevronLeft size={44} color={COLORS.brandPink} />
          </ArrowButton>
          <ArrowButton onClick={next} aria-label="Next">
            <ChevronRight size={44} color={COLORS.brandPink} />
          </ArrowButton>
        </ArrowWrapper>
      </TestimonialsContainer>
    </TestimonialsSection>
  );
};

export default Testimonials;