"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Block, Inner, Intro } from "@/components/ui/Block";
import { Heading } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import GalleryLightbox from "./GalleryLightbox";

import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import {
  galleryItems,
  galleryCollections,
  type GalleryCollectionId,
  type GalleryOrientation,
} from "@/data/gallery";

gsap.registerPlugin(ScrollTrigger);

/* ── Header / filters ───────────────────────────────────────── */

const Head = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Filter = styled.button<{ $active: boolean }>`
  padding: 10px 20px;
  border-radius: 50px;
  border: 1px solid ${({ $active }) => ($active ? COLORS.brandPink : "rgba(255, 255, 255, 0.2)")};
  background: ${({ $active }) => ($active ? COLORS.brandPink : "transparent")};
  color: ${({ $active }) => ($active ? COLORS.white : COLORS.subtle)};
  font-family: ${FONT.urbanist};
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
  cursor: pointer;
  transition: background 0.35s ease, border-color 0.35s ease, color 0.35s ease;

  &:hover {
    border-color: ${COLORS.brandPink};
    color: ${COLORS.white};
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 8px 14px;
    font-size: 14px;
  }
`;

const CollectionNote = styled.p`
  margin: 0;
  font-family: ${FONT.urbanist};
  font-size: 18px;
  line-height: 26px;
  color: ${COLORS.subtle};
  opacity: 0.7;
  max-width: 620px;
  min-height: 52px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 16px;
    line-height: 24px;
    min-height: 48px;
  }
`;

/* ── Asymmetric grid ───────────────────────────────────────── */

const spanMap: Record<GalleryOrientation, number> = {
  landscape: 7,
  square: 5,
  portrait: 4,
};

const ratioMap: Record<GalleryOrientation, string> = {
  landscape: "16 / 10",
  square: "1 / 1",
  portrait: "3 / 4",
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-auto-flow: dense;
  gap: 20px;
  align-items: end;

  @media (max-width: ${BREAKPOINTS.md}px) { gap: 14px; }
  @media (max-width: ${BREAKPOINTS.sm}px) { gap: 12px; }
`;

const Tile = styled.button<{ $o: GalleryOrientation }>`
  position: relative;
  display: block;
  padding: 0;
  border: 0;
  cursor: pointer;
  grid-column: span ${({ $o }) => spanMap[$o]};
  aspect-ratio: ${({ $o }) => ratioMap[$o]};
  overflow: hidden;
  background: ${COLORS.surfaceDark2};
  text-align: left;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-column: span ${({ $o }) => ($o === "landscape" ? 12 : 6)};
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    grid-column: span 12;
  }

  img {
    object-fit: cover;
    transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover img,
  &:focus-visible img {
    transform: scale(1.06);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${COLORS.brandPink};
  }
`;

const Scrim = styled.span`
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
  padding: 22px;
  background: linear-gradient(to top, rgba(8, 9, 14, 0.85) 0%, rgba(8, 9, 14, 0) 55%);
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.4s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);

  ${Tile}:hover &,
  ${Tile}:focus-visible & {
    opacity: 1;
    transform: translateY(0);
  }

  @media (hover: none) {
    opacity: 1;
    transform: none;
    background: linear-gradient(to top, rgba(8, 9, 14, 0.7) 0%, rgba(8, 9, 14, 0) 45%);
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 16px;
  }
`;

const ScrimTitle = styled.span`
  font-family: ${FONT.helvetica};
  font-weight: 400;
  font-size: clamp(20px, 2vw, 30px);
  line-height: 1.05;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: ${COLORS.white};
`;

const ScrimMeta = styled.span`
  font-family: ${FONT.urbanist};
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.subtle};
  opacity: 0.75;
`;

const Empty = styled.p`
  grid-column: 1 / -1;
  margin: 0;
  padding: 64px 0;
  text-align: center;
  font-family: ${FONT.urbanist};
  font-size: 18px;
  color: ${COLORS.subtle};
  opacity: 0.7;
`;

/* ── Component ─────────────────────────────────────────────── */

type FilterId = "all" | GalleryCollectionId;

const GalleryGrid = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<FilterId>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? galleryItems : galleryItems.filter((i) => i.collection === filter)),
    [filter]
  );

  const note =
    filter === "all"
      ? "Four disciplines, one archive. Filter by the kind of space you are imagining."
      : galleryCollections.find((c) => c.id === filter)?.description ?? "";

  /* Scroll-driven entrance — mirrors the clip + scale reveal used
     across the rest of the site. */
  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-head]").forEach((el, i) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              delay: i * 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            }
          );
        });
      });
    }, rootRef);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  /* Tiles are revealed per-filter so switching a collection always
     produces a fresh staggered entrance. */
  useLayoutEffect(() => {
    if (!gridRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tiles = Array.from(gridRef.current.querySelectorAll<HTMLElement>("[data-tile]"));

    if (reduce) {
      gsap.set(tiles, { opacity: 1, y: 0, clearProps: "clipPath,scale" });
      ScrollTrigger.refresh();
      return;
    }

    const ctx = gsap.context(() => {
      tiles.forEach((tile) => {
        const img = tile.querySelector("img");
        const st = { trigger: tile, start: "top 94%", once: true };

        gsap.fromTo(
          tile,
          { opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0 0 0% 0)",
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: st,
          }
        );

        if (img) {
          gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.4, ease: "power3.out", scrollTrigger: st });
        }
      });
    }, gridRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [filter]);

  /* Filter switch: quick crossfade-in for tiles still in view. */
  useEffect(() => {
    if (!gridRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tiles = Array.from(gridRef.current.querySelectorAll<HTMLElement>("[data-tile]"));
    if (!tiles.length) return;

    gsap.fromTo(
      tiles,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.04, ease: "power2.out", overwrite: true }
    );
  }, [filter]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  return (
    <div ref={rootRef}>
      <Block $tone="dark">
        <Inner>
          <Head>
            <Intro>
              <Heading color={COLORS.white} data-head>
                Selected <span className="highlightTxt">Work</span>
              </Heading>
              <Lead $light data-head>
                Every frame below was captured in a finished space — no renders, no staging.
                Browse the archive by discipline.
              </Lead>
              <CollectionNote data-head>{note}</CollectionNote>
            </Intro>

            <Filters data-head role="tablist" aria-label="Gallery categories">
              <Filter
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                $active={filter === "all"}
                onClick={() => setFilter("all")}
              >
                All ({galleryItems.length})
              </Filter>
              {galleryCollections.map((c) => (
                <Filter
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === c.id}
                  $active={filter === c.id}
                  onClick={() => setFilter(c.id)}
                >
                  {c.label}
                </Filter>
              ))}
            </Filters>
          </Head>

          <Grid ref={gridRef}>
            {visible.length === 0 && <Empty>No images in this collection yet.</Empty>}

            {visible.map((item, i) => (
              <Tile
                key={item.id}
                data-tile
                $o={item.orientation}
                onClick={() => setLightboxIndex(i)}
                aria-label={`Open preview: ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading={i < 3 ? "eager" : "lazy"}
                />
                <Scrim>
                  <ScrimTitle>{item.title}</ScrimTitle>
                  <ScrimMeta>
                    {item.subtitle} · {item.category}
                  </ScrimMeta>
                </Scrim>
              </Tile>
            ))}
          </Grid>
        </Inner>
      </Block>

      {lightboxIndex !== null && (
        <GalleryLightbox
          items={visible}
          index={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
};

export default GalleryGrid;
