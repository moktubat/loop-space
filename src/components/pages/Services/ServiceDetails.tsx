"use client";

import { useLayoutEffect, useRef } from "react";
import styled, { css } from "styled-components";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { bodyText } from "@/styles/typography";
import { COLORS, FONT, BREAKPOINTS, EASE } from "@/styles/variables";
import { Heading } from "@/components/ui/Heading";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { Lead } from "@/components/ui/Lead";
import { BreadcrumbItem } from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import { ArrowDownRight, PROCESS_ICONS } from "@/components/ui/Icons";
import FAQ from "@/components/ui/FAQ";
import CTABox from "@/components/ui/CTABox";
import ClientVoicesSlider from "@/components/ui/ClientVoicesSlider";
import { toVoiceItems } from "@/data/clientVoices";
import ProjectCard, { CardGrid } from "@/components/ui/ProjectCard";
import ServiceCard from "@/components/ui/ServiceCard";
import DetailHero from "@/components/ui/DetailHero";
import type { Service } from "@/data/services";
import type { WorkProject } from "@/data/works";

gsap.registerPlugin(ScrollTrigger);

/* ── HERO */

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: 48px;
  align-items: end;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const HeroLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Paragraph = styled.p`
  ${bodyText}
  margin: 0;
  color: ${COLORS.textMuted};
`;

const Pills = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  li {
    padding: 8px 16px;
    border: 1px solid ${COLORS.subtle};
    border-radius: 50px;
    background: ${COLORS.white};
    font-family: ${FONT.urbanist};
    font-size: 14px;
    font-weight: 500;
    color: ${COLORS.textPrimary};
    transition: background 0.3s ${EASE.out}, color 0.3s ${EASE.out}, border-color 0.3s ${EASE.out};

    @media (hover: hover) {
      &:hover {
        border-color: ${COLORS.brandPink};
        color: ${COLORS.brandPink};
      }
    }
  }
`;

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    flex-direction: column;
  }
`;

const HeroMedia = styled.div`
  position: relative;
  height: 600px;

  @media (max-width: ${BREAKPOINTS.md}px) { height: 460px; }
  @media (max-width: ${BREAKPOINTS.sm}px) { height: 340px; }
`;

const ImageBox = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: ${COLORS.lightGray};
  img { object-fit: cover; }
`;

const HeroFloat = styled.div`
  position: absolute;
  left: -48px;
  bottom: -56px;
  width: 220px;
  height: 280px;
  border: 8px solid ${COLORS.white};
  background: ${COLORS.lightGray};
  z-index: 2;
  will-change: transform;
  img { object-fit: cover; }

  @media (max-width: ${BREAKPOINTS.md}px) {
    left: 16px; bottom: -32px;
    width: 160px; height: 200px;
    border-width: 6px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    width: 110px; height: 140px;
    left: 12px; bottom: -24px;
  }
`;

/* ── OVERVIEW */

const Split = styled.div<{ $reverse?: boolean }>`
  display: flex;
  flex-direction: ${({ $reverse }) => ($reverse ? "row-reverse" : "row")};
  gap: 48px;
  align-items: center;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex-direction: column;
    align-items: stretch;
    gap: 32px;
  }
`;

const SplitMedia = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 640px;

  @media (max-width: ${BREAKPOINTS.md}px) { height: 420px; width: 100%; }
  @media (max-width: ${BREAKPOINTS.sm}px) { height: 320px; }
`;

const SplitText = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const OverviewHeading = styled.h2`
  margin: 0;
  font-family: ${FONT.helvetica};
  font-weight: 400;
  font-size: clamp(30px, 4vw, 52px);
  line-height: 1.1;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  color: ${COLORS.textPrimary};
`;

const Points = styled.ul`
  list-style: none;
  padding: 0;
  margin: 12px 0 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 24px;

  li {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 0;
    border-top: 1px solid ${COLORS.subtle};
    font-family: ${FONT.urbanist};
    font-size: 18px;
    color: ${COLORS.textPrimary};
  }

  li::before {
    content: "";
    flex-shrink: 0;
    width: 10px;
    height: 10px;
    background: ${COLORS.brandPink};
    border-radius: 50%;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    grid-template-columns: 1fr;
    li { font-size: 16px; }
  }
`;

/* ── OFFERS */

const OfferGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 24px;

  @media (max-width: ${BREAKPOINTS.md}px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: ${BREAKPOINTS.sm}px) { grid-template-columns: 1fr; gap: 16px; }
`;

const OfferNumber = styled.span`
  font-family: ${FONT.urbanist};
  font-size: 20px;
  font-weight: 600;
  color: ${COLORS.brandPink};
`;

const OfferCard = styled.article<{ $plain?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  background: ${COLORS.surfaceDark2};
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
  transition: background 0.35s ${EASE.out}, transform 0.35s ${EASE.out}, border-color 0.35s ${EASE.out};

  ${({ $plain }) => $plain && css`
    justify-content: space-between;
    min-height: 100%;
    background:
      radial-gradient(120% 80% at 100% 0%, rgba(234, 43, 123, 0.14) 0%, rgba(234, 43, 123, 0) 60%),
      ${COLORS.surfaceDark2};

    ${OfferNumber} { font-size: clamp(56px, 6vw, 88px); line-height: 1; font-family: ${FONT.helvetica}; font-weight: 400; }
  `}

  &::after {
    content: "";
    position: absolute;
    left: 0; bottom: 0;
    height: 3px;
    width: 0;
    background: ${COLORS.brandPink};
    transition: width 0.5s ${EASE.out};
  }

  @media (hover: hover) {
    &:hover { background-color: ${COLORS.surfaceDark3}; border-color: rgba(255, 255, 255, 0.2); transform: translateY(-6px); }
    &:hover::after { width: 100%; }
  }

    h3 {
    margin: 0 0 10px;
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: 24px;
    line-height: 1.2;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: ${COLORS.white};

    @media (max-width: ${BREAKPOINTS.sm}px) { font-size: 20px; }
  }

  p {
    margin: 0;
    font-family: ${FONT.urbanist};
    font-size: 16px;
    line-height: 1.6;
    color: ${COLORS.subtle};
    opacity: 0.8;
  }
`;

const OfferImage = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;

  img {
    object-fit: cover;
    transition: transform 0.8s ${EASE.out};
  }

  @media (hover: hover) {
    ${OfferCard}:hover & img { transform: scale(1.05); }
  }
`;

const ImageNote = styled.p`
  margin: -24px 0 0;
  font-family: ${FONT.urbanist};
  font-size: 14px;
  color: ${COLORS.textMuted};

  @media (max-width: ${BREAKPOINTS.sm}px) { margin-top: -16px; }
`;

/* ── GALLERY */

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
  align-items: end;

  @media (max-width: ${BREAKPOINTS.md}px) { gap: 16px; }
`;

const spanMap = { landscape: 8, portrait: 4, square: 6 } as const;
const ratioMap = { landscape: "4 / 3", portrait: "3 / 4", square: "1 / 1" } as const;

const GalleryItem = styled.div<{ $o: keyof typeof spanMap }>`
  position: relative;
  grid-column: span ${({ $o }) => spanMap[$o]};
  aspect-ratio: ${({ $o }) => ratioMap[$o]};
  overflow: hidden;
  background: ${COLORS.lightGray};

  img { object-fit: cover; transition: transform 0.8s ${EASE.out}; }
  @media (hover: hover) { &:hover img { transform: scale(1.04); } }

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-column: span ${({ $o }) => ($o === "landscape" ? 12 : 6)};
  }
  @media (max-width: ${BREAKPOINTS.sm}px) { grid-column: span 12; }
`;

/* ── PROCESS TIMELINE */

const Timeline = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
`;

const TimelineLine = styled.span`
  position: absolute;
  top: 0; bottom: 0;
  left: calc(50% - 1.5px);
  width: 0;
  border-left: 3px dotted ${COLORS.brandPink};
  pointer-events: none;

  @media (max-width: ${BREAKPOINTS.md}px) { left: 34.5px; }
`;

const TimelineNum = styled.div`
  grid-area: num;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  background: ${COLORS.bgDark};

  small {
    font-family: ${FONT.urbanist};
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${COLORS.white};
  }

  strong {
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(40px, 5vw, 64px);
    line-height: 1;
    color: ${COLORS.brandPink};
  }
`;

const TimelineText = styled.div`
  grid-area: text;
  align-self: center;
  padding-bottom: 24px;
  border-bottom: 3px dotted rgba(255, 255, 255, 0.25);

  h3 {
    margin: 0 0 12px;
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(28px, 4vw, 56px);
    line-height: 1;
    letter-spacing: -0.03em;
    text-transform: uppercase;
    color: ${COLORS.white};
  }

  p {
    margin: 0;
    max-width: 440px;
    font-family: ${FONT.urbanist};
    font-size: 18px;
    line-height: 1.6;
    color: ${COLORS.subtle};
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    border-bottom: none;
    padding-bottom: 0;
    p { font-size: 16px; }
  }
`;

const TimelineIcon = styled.div`
  grid-area: icon;
  align-self: center;
  justify-self: center;
  display: flex;
  color: ${COLORS.brandPink};

  svg {
    width: clamp(100px, 12vw, 150px);
    height: auto;
    transition: transform 0.6s ease;
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    justify-self: start;
    margin-top: 16px;
    svg { width: 56px; }
  }
`;

const TimelineRow = styled.div<{ $flip: boolean }>`
  display: grid;
  grid-template-columns: 1fr 120px 1fr;
  grid-template-areas: ${({ $flip }) => ($flip ? '"icon num text"' : '"text num icon"')};
  align-items: center;
  column-gap: 32px;
  padding: 40px 0;

  ${({ $flip }) =>
    $flip &&
    css`
      ${TimelineText} { text-align: right; }
      ${TimelineText} p { margin-left: auto; }
    `}

  &:hover ${TimelineIcon} svg { transform: scale(1.08) rotate(-4deg); }

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 72px 1fr;
    grid-template-areas: "num text" "num icon";
    column-gap: 16px;
    padding: 28px 0;

    ${TimelineText} { text-align: left; }
    ${TimelineText} p { margin-left: 0; }
  }
`;

/* ── BENEFITS */

const accents = ["#5a378f", COLORS.brandPink, "#f04438", "#f5a524", "#12a07a", "#2e90fa"];

const BenefitGrid = styled.div<{ $count: number }>`
  display: grid;
  gap: 24px;
  grid-template-columns: ${({ $count }) =>
    $count === 4 ? "repeat(4, minmax(0, 1fr))" : $count === 5 ? "repeat(6, minmax(0, 1fr))" : "repeat(3, minmax(0, 1fr))"};

  ${({ $count }) => $count === 5 && css`
    & > * { grid-column: span 2; }
    & > :nth-child(n + 4) { grid-column: span 3; }
  `}

  @media (max-width: ${BREAKPOINTS.lg - 1}px) {
    ${({ $count }) => $count === 4 && css`grid-template-columns: repeat(2, minmax(0, 1fr));`}
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    & > *, & > :nth-child(n + 4) { grid-column: auto; }
    ${({ $count }) => $count % 2 === 1 && css`& > :last-child { grid-column: 1 / -1; }`}
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    & > :last-child { grid-column: auto; }
  }
`;

const BenefitHead = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 8px 0;

  .num {
    font-family: ${FONT.urbanist};
    font-size: 18px;
    font-weight: 700;
    color: ${COLORS.white};
  }

  h3 {
    margin: 0;
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(20px, 1.8vw, 24px);
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: ${COLORS.white};

    @media (max-width: ${BREAKPOINTS.sm}px) { font-size: 22px; }
  }

  svg {
    margin-top: 8px;
    transition: transform 0.4s ease;
  }
`;

const BenefitBody = styled.div`
  flex: 1;
  padding: 16px;
  background: ${COLORS.white};
  border-radius: 6px;

  p {
    margin: 0;
    font-family: ${FONT.urbanist};
    font-size: 17px;
    line-height: 1.6;
    color: ${COLORS.textMuted};

    @media (max-width: ${BREAKPOINTS.sm}px) { font-size: 16px; }
  }
`;

const BenefitCard = styled.article<{ $c: string }>`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 12px;
  background: ${({ $c }) => $c};
  border-radius: 8px;
  transition: transform 0.35s ${EASE.out}, box-shadow 0.35s ${EASE.out};

  @media (hover: hover) {
    &:hover { transform: translateY(-6px); box-shadow: 0 16px 30px rgba(29, 31, 44, 0.15); }
    &:hover ${BenefitHead} svg { transform: translate(4px, 4px); }
  }
`;

/* ── COMPONENT ── */

interface ServiceDetailsProps {
  service: Service;
  relatedServices: Service[];
  projects: WorkProject[];
}


/* Same spacing as the home Client Voices: cards, then arrows. */
const VoicesWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 64px;
  min-width: 0;

  @media (max-width: ${BREAKPOINTS.md}px) {
    gap: 48px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    gap: 32px;
  }
`;

const ServiceDetails = ({ service, relatedServices, projects }: ServiceDetailsProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title, current: true },
  ];

  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ease = "power3.out";

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 40 },
            {
              opacity: 1, y: 0, duration: 0.9, ease,
              scrollTrigger: { trigger: el, start: "top 88%", once: true }
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
          const img = el.querySelector("img");
          const st = { trigger: el, start: "top 88%", once: true };

          gsap.fromTo(
            el,
            { clipPath: "inset(0 0 100% 0)" },
            { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease, scrollTrigger: st }
          );
          if (img) {
            gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.6, ease, scrollTrigger: st });
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax) || -60;
          gsap.fromTo(
            el,
            { y: 0 },
            {
              y: amount, ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 1 },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)", ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top 70%", end: "bottom 70%", scrub: 1 },
            }
          );
        });

        gsap.set("[data-stagger]", { opacity: 0, y: 50 });
        ScrollTrigger.batch("[data-stagger]", {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease, overwrite: true }),
        });
      });
    }, rootRef);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [service.slug]);

  return (
    <div ref={rootRef}>
      {/* ─────────── HERO ── uses shared DetailHero ────────── */}
      <DetailHero breadcrumbItems={breadcrumbItems} title={service.title}>
        <HeroGrid>
          <HeroLeft>
            <Paragraph data-reveal>{service.hero.description}</Paragraph>
            <Pills data-reveal>
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </Pills>
            <ButtonRow data-reveal>
              <Button href={service.cta.buttonLink} arrow arrowColor="#fff">
                {service.cta.buttonText}
              </Button>
              <Button href="/services" variant="outline" arrow arrowColor={COLORS.brandPink}>
                All Services
              </Button>
            </ButtonRow>
          </HeroLeft>

          <HeroMedia>
            <ImageBox data-clip>
              <Image
                src={service.hero.image}
                alt={service.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </ImageBox>

            <HeroFloat data-parallax="-50">
              <Image src={service.images.wide} alt={`${service.title} detail`} fill sizes="220px" />
            </HeroFloat>
          </HeroMedia>
        </HeroGrid>
      </DetailHero>

      {/* ─────────── OVERVIEW ────────── */}
      <Block $tone="light">
        <Inner>
          <Split>
            <SplitMedia data-clip>
              <ImageBox>
                <Image src={service.overview.image} alt={service.overview.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" />
              </ImageBox>
            </SplitMedia>

            <SplitText>
              <OverviewHeading data-reveal>{service.overview.heading}</OverviewHeading>
              {service.overview.description.map((paragraph, i) => (
                <Paragraph key={i} data-reveal>{paragraph}</Paragraph>
              ))}
              <Points data-reveal>
                {service.bullets.slice(0, 6).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </Points>
            </SplitText>
          </Split>
        </Inner>
      </Block>

      {/* ─────────── OFFERS ────────── */}
      <Block $tone="dark">
        <Inner>
          <Intro data-reveal>
            <Heading color={COLORS.white}>
              What We <span className="highlightTxt">Offer</span>
            </Heading>
            <Lead $light>
              Tailored solutions designed around your requirements, preferences, and project goals.
            </Lead>
          </Intro>

          <OfferGrid>
            {service.offers.map((offer, i) => (
              <OfferCard key={`${offer.title}-${i}`} $plain={!offer.image} data-stagger>
                <OfferNumber>{String(i + 1).padStart(2, "0")}</OfferNumber>
                {offer.image && (
                  <OfferImage>
                    <Image src={offer.image} alt={offer.title} fill sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  </OfferImage>
                )}
                <div>
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>
                </div>
              </OfferCard>
            ))}
          </OfferGrid>
        </Inner>
      </Block>

      {/* ─────────── FEATURED PROJECTS ── real works delivered under this service ────────── */}
      {projects.length > 0 && (
        <Block $tone="white">
          <Inner>
            <Intro data-reveal>
              <Heading>Featured <span className="highlightTxt">Work</span></Heading>
              <Lead>Completed {service.title.toLowerCase()} projects from our portfolio.</Lead>
            </Intro>

            <CardGrid $cols={projects.length === 1 ? 1 : projects.length >= 3 ? 3 : 2}>
              {projects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  category={service.title}
                  wide={projects.length === 1}
                  data-stagger=""
                />
              ))}
            </CardGrid>
            {projects.some((p) => p.imagery === "illustrative") && (
              <ImageNote>Project images are illustrative, selected from our studio library.</ImageNote>
            )}
          </Inner>
        </Block>
      )}

      {/* ─────────── GALLERY ────────── */}
      {service.gallery.length > 0 && (
        <Block $tone="light">
          <Inner>
            <Intro data-reveal>
              <Heading>Design <span className="highlightTxt">Gallery</span></Heading>
              <Lead>A closer look at the spaces, materials, and details that inspire our work.</Lead>
            </Intro>

            <GalleryGrid>
              {service.gallery.map((item, i) => (
                <GalleryItem key={`${item.imageAlt}-${i}`} $o={item.orientation} data-clip>
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 66vw" />
                </GalleryItem>
              ))}
            </GalleryGrid>
          </Inner>
        </Block>
      )}

      {/* ─────────── PROCESS ────────── */}
      <Block $tone="dark">
        <Inner>
          <Intro data-reveal>
            <Heading color={COLORS.white}>Our <span className="highlightTxt">Process</span></Heading>
            <Lead $light>A considered approach that takes your project from the first conversation to delivery.</Lead>
          </Intro>

          <Timeline>
            <TimelineLine data-line aria-hidden="true" />
            {service.process.map((item, i) => {
              const Icon = PROCESS_ICONS[i % PROCESS_ICONS.length];
              return (
                <TimelineRow key={item.step} $flip={i % 2 === 1} data-reveal>
                  <TimelineText>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </TimelineText>
                  <TimelineNum>
                    <small>Step</small>
                    <strong>{item.step}</strong>
                  </TimelineNum>
                  <TimelineIcon aria-hidden="true">
                    <Icon />
                  </TimelineIcon>
                </TimelineRow>
              );
            })}
          </Timeline>
        </Inner>
      </Block>

      {/* ─────────── BENEFITS ────────── */}
      <Block $tone="white">
        <Inner>
          <Intro data-reveal>
            <Heading>Why <span className="highlightTxt">Choose Us</span></Heading>
            <Lead>Thoughtful planning, a tailored approach, and careful attention to detail.</Lead>
          </Intro>

          <BenefitGrid $count={service.benefits.length}>
            {service.benefits.map((benefit, i) => (
              <BenefitCard key={benefit.title} $c={accents[i % accents.length]} data-stagger>
                <BenefitHead>
                  <span className="num">{String(i + 1).padStart(2, "0")}.</span>
                  <h3>{benefit.title}</h3>
                  <ArrowDownRight size={24} />
                </BenefitHead>
                <BenefitBody>
                  <p>{benefit.description}</p>
                </BenefitBody>
              </BenefitCard>
            ))}
          </BenefitGrid>
        </Inner>
      </Block>

      {/* ─────────── TESTIMONIALS ────────── */}
      {service.testimonials.length > 0 && (
        <Block $tone="light">
          <Inner>
            <Intro data-reveal>
              <Heading>Client <span className="highlightTxt">Voices</span></Heading>
              <Lead>What clients say about working with us on {service.title.toLowerCase()}.</Lead>
            </Intro>

            <VoicesWrap data-reveal>
              <ClientVoicesSlider items={toVoiceItems([service])} />
            </VoicesWrap>
          </Inner>
        </Block>
      )}

      {/* ─────────── FAQ ── uses shared ui/FAQ ────────── */}
      <Block $tone="white">
        <Inner>
          <Intro data-reveal>
            <Heading>Common <span className="highlightTxt">Questions</span></Heading>
            <Lead>
              Answers to what people ask most about our {service.title.toLowerCase()} service.
            </Lead>
          </Intro>

          <FAQ items={service.faqs} defaultOpen={0} data-reveal />
        </Inner>
      </Block>

      {/* ─────────── CTA ────────── */}
      <CTABox
        title={service.cta.title}
        description={service.cta.description}
        buttonText={service.cta.buttonText}
        buttonLink={service.cta.buttonLink}
      />

      {/* ─────────── RELATED ────────── */}
      {relatedServices.length > 0 && (
        <Block $tone="light">
          <Inner>
            <Intro data-reveal>
              <Heading>More <span className="highlightTxt">Services</span></Heading>
              <Lead>Discover more ways we can help bring your next project to life.</Lead>
            </Intro>

            <CardGrid $cols={3}>
              {relatedServices.map((related) => (
                <ServiceCard key={related.id} service={related} data-stagger="" />
              ))}
            </CardGrid>
          </Inner>
        </Block>
      )}
    </div>
  );
};

export default ServiceDetails;