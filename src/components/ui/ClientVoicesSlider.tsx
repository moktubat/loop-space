"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import styled from "styled-components";
import Image, { type StaticImageData } from "next/image";
import gsap from "gsap";

import { BREAKPOINTS, COLORS, FONT } from "@/styles/variables";
import { ChevronLeft, ChevronRight } from "@/components/ui/Icons";

export interface VoiceItem {
  title?: string;
  review: string;
  reviewer: string;
  designation: string;
  image: StaticImageData;
  companyLogo?: StaticImageData;
  rating?: number;
}

/* Styled Components (shared with the home page "Client Voices" slider) */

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
  min-width: 0;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex: 0 0 100%;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 20px;
  }
`;

const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Stars = styled.div`
  display: flex;
  gap: 4px;
  color: ${COLORS.brandPink};
  font-size: 18px;
  letter-spacing: 2px;
  line-height: 1;
`;

const Title = styled.h3`
  color: ${COLORS.textPrimary};
  font-family: ${FONT.urbanist};
  font-size: clamp(24px, 2.2vw, 30px);
  font-weight: 600;
  line-height: 1.2;
  margin: 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 24px;
    line-height: 30px;
  }
`;

const Review = styled.p`
  color: ${COLORS.textMuted};
  font-family: ${FONT.urbanist};
  font-size: clamp(16px, 1.5vw, 20px);
  line-height: 1.5;
  margin: 0;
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
  flex-wrap: wrap;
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
  min-width: 0;
`;

const ReviewerImage = styled(Image)`
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    width: 52px;
    height: 52px;
  }
`;

const ReviewerInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const ReviewerName = styled.span`
  color: ${COLORS.textPrimary};
  font-family: ${FONT.urbanist};
  font-size: clamp(18px, 1.7vw, 24px);
  font-weight: 600;
  line-height: 1.3;
`;

const ReviewerDesignation = styled.span`
  color: ${COLORS.textMuted};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
`;

const LogoWrapper = styled.div`
  flex-shrink: 0;
  display: flex;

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
  gap: 16px;
  margin-top: -24px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    margin-top: -8px;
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

  @media (hover: hover) {
    &:hover svg rect.bg {
      fill: ${COLORS.brandPink};
    }
    &:hover svg path.arrow {
      fill: white;
    }
  }
`;


/* Component */

const ClientVoicesSlider = ({ items }: { items: VoiceItem[] }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const total = items.length;
  const canSlide = total > 1;
  const indexRef = useRef(canSlide ? total : 0);

  const looped = useMemo(
    () => (canSlide ? [...items, ...items, ...items] : items),
    [items, canSlide]
  );

  const [index, setIndex] = useState(canSlide ? total : 0);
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
    if (!canSlide) return;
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
    // Mount-only: position the looped track once; later moves go through slideTo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (step: number) => {
    if (isBusy) return;
    setIsBusy(true);
    const newIndex = index + step;
    setIndex(newIndex);
    slideTo(newIndex);
  };

  return (
    <>
      <Viewport>
        <Track ref={trackRef}>
          {looped.map((t, i) => (
            <Item key={i} aria-hidden={canSlide && (i < total || i >= total * 2) ? true : undefined}>
              <TextWrapper>
                {t.rating ? (
                  <Stars aria-label={`Rated ${t.rating} out of 5`}>{"★".repeat(t.rating)}</Stars>
                ) : null}
                {t.title && <Title>{t.title}</Title>}
                <Review>{t.title ? t.review : `“${t.review}”`}</Review>
              </TextWrapper>

              <Divider />

              <ReviewerRow>
                <ReviewerLeft>
                  <ReviewerImage src={t.image} alt="" width={60} height={60} />
                  <ReviewerInfo>
                    <ReviewerName>{t.reviewer}</ReviewerName>
                    <ReviewerDesignation>{t.designation}</ReviewerDesignation>
                  </ReviewerInfo>
                </ReviewerLeft>

                {t.companyLogo && (
                  <LogoWrapper>
                    <Image src={t.companyLogo} alt={`${t.designation.split(" of ").pop()} logo`} width={140} height={42} />
                  </LogoWrapper>
                )}
              </ReviewerRow>
            </Item>
          ))}
        </Track>
      </Viewport>

      {canSlide && (
        <ArrowWrapper>
          <ArrowButton type="button" onClick={() => go(-1)} aria-label="Previous testimonial">
            <ChevronLeft size={44} color={COLORS.brandPink} />
          </ArrowButton>
          <ArrowButton type="button" onClick={() => go(1)} aria-label="Next testimonial">
            <ChevronRight size={44} color={COLORS.brandPink} />
          </ArrowButton>
        </ArrowWrapper>
      )}
    </>
  );
};

export default ClientVoicesSlider;
