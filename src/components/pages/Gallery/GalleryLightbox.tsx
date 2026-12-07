"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styled from "styled-components";
import Image from "next/image";
import gsap from "gsap";

import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import { ChevronLeft, ChevronRight } from "@/components/ui/Icons";
import type { GalleryItem } from "@/data/gallery";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(8, 9, 14, 0.92);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  opacity: 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 12px;
  }
`;

const Panel = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: min(1180px, 100%);
  max-height: 100%;
  opacity: 0;
`;

const Stage = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  height: min(74vh, 760px);
  overflow: hidden;
  background: ${COLORS.surfaceDark2};

  img {
    object-fit: contain;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    height: 62vh;
  }
`;

const Bar = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  color: ${COLORS.white};

  @media (max-width: ${BREAKPOINTS.sm}px) {
    align-items: center;
  }
`;

const Caption = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;

  strong {
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(20px, 2.4vw, 32px);
    line-height: 1.05;
    letter-spacing: -0.02em;
    text-transform: uppercase;
  }

  span {
    font-family: ${FONT.urbanist};
    font-size: 15px;
    color: ${COLORS.subtle};
    opacity: 0.7;
  }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;

  .count {
    font-family: ${FONT.urbanist};
    font-size: 15px;
    color: ${COLORS.subtle};
    letter-spacing: 0.04em;
    margin-right: 4px;
  }
`;

const IconButton = styled.button`
  display: inline-flex;
  padding: 0;
  background: transparent;
  border: 0;
  cursor: pointer;
  transition: transform 0.3s ease;

  svg {
    transition: transform 0.3s ease;
  }

  /* The Chevron icons ship their own square border — flip the
     outline and arrow to pink/white on hover. */
  &:hover svg .arrow {
    fill: ${COLORS.white};
  }

  &:hover svg .border {
    stroke: ${COLORS.brandPink};
  }

  &:hover {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid ${COLORS.brandPink};
    outline-offset: 2px;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    svg {
      width: 40px;
      height: 40px;
    }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: -52px;
  right: 0;
  width: 44px;
  height: 44px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: ${COLORS.white};
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  transition: background 0.3s ease, border-color 0.3s ease, transform 0.4s ease;

  &:hover {
    background: ${COLORS.brandPink};
    border-color: ${COLORS.brandPink};
    transform: rotate(90deg);
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    top: 8px;
    right: 8px;
    z-index: 3;
    background: rgba(12, 13, 18, 0.7);
  }
`;

interface GalleryLightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

const GalleryLightbox = ({ items, index, onClose, onNavigate }: GalleryLightboxProps) => {
  const [mounted, setMounted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const item = items[index];

  useEffect(() => setMounted(true), []);

  /* ── Lock scroll, restore focus, wire keyboard ── */
  useEffect(() => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closingRef.current = false;

    return () => {
      document.body.style.overflow = prevOverflow;
      returnFocusRef.current?.focus?.();
    };
  }, []);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onClose();
      return;
    }

    gsap.to(panelRef.current, {
      opacity: 0,
      scale: 0.96,
      duration: 0.3,
      ease: "power2.in",
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: onClose,
    });
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onNavigate, requestClose]);

  /* ── Open animation ── */
  useLayoutEffect(() => {
    if (!mounted) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      gsap.set([overlayRef.current, panelRef.current], { opacity: 1 });
      return;
    }

    const tl = gsap.timeline();
    tl.to(overlayRef.current, { opacity: 1, duration: 0.35, ease: "power2.out" })
      .fromTo(
        panelRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
        0.05
      )
      .fromTo(
        stageRef.current,
        { clipPath: "inset(0 0 30% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power3.out" },
        0.1
      );

    return () => {
      tl.kill();
    };
  }, [mounted]);

  /* ── Crossfade when navigating ── */
  useLayoutEffect(() => {
    if (!mounted) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const img = stageRef.current?.querySelector("img");
    if (!img) return;

    gsap.fromTo(
      img,
      { opacity: 0, scale: 1.04 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }
    );
  }, [index, mounted]);

  if (!mounted || !item) return null;

  return createPortal(
    <Overlay
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${item.title}`}
      onClick={requestClose}
    >
      <Panel ref={panelRef} onClick={(e) => e.stopPropagation()}>
        <CloseButton type="button" onClick={requestClose} aria-label="Close preview">
          ×
        </CloseButton>

        <Stage ref={stageRef}>
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 1180px"
            priority
          />
        </Stage>

        <Bar>
          <Caption>
            <strong>{item.title}</strong>
            <span>
              {item.subtitle} — {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </Caption>

          <Controls>
            <span className="count">
              {item.category}
            </span>
            <IconButton
              type="button"
              aria-label="Previous image"
              onClick={() => onNavigate((index - 1 + items.length) % items.length)}
            >
              <ChevronLeft size={30} color={COLORS.white} />
            </IconButton>
            <IconButton
              type="button"
              aria-label="Next image"
              onClick={() => onNavigate((index + 1) % items.length)}
            >
              <ChevronRight size={30} color={COLORS.white} />
            </IconButton>
          </Controls>
        </Bar>
      </Panel>
    </Overlay>,
    document.body
  );
};

export default GalleryLightbox;
