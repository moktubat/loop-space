"use client";

import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import galleryImg2 from "@/assets/galleryImg2.jpg";
import galleryImg5 from "@/assets/galleryImg5.webp";
import aboutImg1 from "@/assets/aboutImg1.webp";

import PageHeader from "@/components/ui/PageHeader";
import { container } from "@/styles/mixins";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import { galleryStats } from "@/data/gallery";

gsap.registerPlugin(ScrollTrigger);

const StatsBar = styled.div`
  ${container}
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  padding: 0 16px 100px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    padding-bottom: 60px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    grid-template-columns: 1fr;
    gap: 0;
    padding-bottom: 40px;
  }
`;

const Stat = styled.div`
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding-top: 20px;
  border-top: 1px solid ${COLORS.subtle};

  &:first-child {
    border-top: 2px solid ${COLORS.brandPink};
  }

  strong {
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(40px, 5vw, 64px);
    line-height: 1;
    letter-spacing: -0.04em;
    color: ${COLORS.textPrimary};
  }

  span {
    font-family: ${FONT.urbanist};
    font-size: 16px;
    line-height: 22px;
    color: ${COLORS.textMuted};
    max-width: 140px;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 16px 0;
    gap: 12px;

    span {
      max-width: none;
      font-size: 15px;
    }
  }
`;

const GalleryHero = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-reveal]",
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: "[data-reveal]", start: "top 92%", once: true },
          }
        );
      });
    }, rootRef);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <PageHeader
        introText="A curated look inside the spaces we have shaped — homes, workplaces and the quiet details in between."
        introImage={galleryImg2}
        headingLine1="Our"
        headingLine2="Gallery"
        rightTallImage={aboutImg1}
        rightMediumImage={galleryImg5}
      />

      <StatsBar>
        {galleryStats.map((stat) => (
          <Stat key={stat.label} data-reveal>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </Stat>
        ))}
      </StatsBar>
    </div>
  );
};

export default GalleryHero;
