"use client";

import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Block, Inner } from "@/components/ui/Block";
import { Heading } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";

import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import { galleryFeatured, galleryCollections } from "@/data/gallery";

gsap.registerPlugin(ScrollTrigger);

const Row = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 1fr 0.9fr;
  gap: 24px;
  align-items: start;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

const Feature = styled.figure<{ $n: number }>`
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: ${({ $n }) => ($n === 1 ? "72px" : $n === 2 ? "24px" : "0")};

  @media (max-width: ${BREAKPOINTS.md}px) {
    margin-top: 0;
  }
`;

const Frame = styled.div<{ $n: number }>`
  position: relative;
  aspect-ratio: ${({ $n }) => ($n === 1 ? "4 / 5" : $n === 2 ? "1 / 1" : "3 / 4")};
  overflow: hidden;
  background: ${COLORS.lightGray};

  img {
    object-fit: cover;
    transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @media (hover: hover) {
    ${Feature}:hover & img {
      transform: scale(1.05);
    }
  }
`;

const Caption = styled.figcaption`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-top: 14px;
  border-top: 1px solid ${COLORS.subtle};

  strong {
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(22px, 2vw, 30px);
    line-height: 1.05;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: ${COLORS.textPrimary};
  }

  span {
    font-family: ${FONT.urbanist};
    font-size: 14px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${COLORS.brandPink};
    white-space: nowrap;
  }
`;

const CollectionRow = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  border-top: 1px solid ${COLORS.subtle};

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    grid-template-columns: 1fr;
  }
`;

const Collection = styled.li`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 20px;

  .idx {
    font-family: ${FONT.urbanist};
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.1em;
    color: ${COLORS.brandPink};
  }

  h3 {
    margin: 0;
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: 26px;
    line-height: 1;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: ${COLORS.textPrimary};
  }

  p {
    margin: 0;
    font-family: ${FONT.urbanist};
    font-size: 15px;
    line-height: 22px;
    color: ${COLORS.textMuted};
  }
`;

const GalleryFeatured = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ease = "power3.out";

        gsap.utils.toArray<HTMLElement>("[data-feature]").forEach((el, i) => {
          const img = el.querySelector("img");
          const st = { trigger: el, start: "top 88%", once: true };

          gsap.fromTo(
            el,
            { opacity: 0, y: 48 },
            { opacity: 1, y: 0, duration: 1, delay: i * 0.1, ease, scrollTrigger: st }
          );

          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.2 },
              { scale: 1, duration: 1.6, ease, scrollTrigger: st }
            );
          }
        });

        gsap.fromTo(
          "[data-collection]",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease,
            scrollTrigger: { trigger: "[data-collections]", start: "top 92%", once: true },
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
      <Block $tone="light">
        <Inner>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Heading data-feature>
              From the <span className="highlightTxt">Archive</span>
            </Heading>
            <Lead data-feature>
              A few frames we keep coming back to — the light at a specific hour,
              the grain of a particular timber, the moment a room finally feels lived in.
            </Lead>
          </div>

          <Row>
            {galleryFeatured.map((f, i) => (
              <Feature key={f.id} $n={i} data-feature>
                <Frame $n={i}>
                  <Image
                    src={f.image}
                    alt={f.imageAlt}
                    fill
                    sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </Frame>
                <Caption>
                  <strong>{f.title}</strong>
                  <span>{f.tag}</span>
                </Caption>
              </Feature>
            ))}
          </Row>

          <CollectionRow data-collections>
            {galleryCollections.map((c, i) => (
              <Collection key={c.id} data-collection>
                <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.label}</h3>
                <p>{c.description}</p>
              </Collection>
            ))}
          </CollectionRow>
        </Inner>
      </Block>
    </div>
  );
};

export default GalleryFeatured;
