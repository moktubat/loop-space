"use client";

import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import DetailHero, { HeroGrid, HeroLeft, HeroParagraph } from "@/components/ui/DetailHero";
import { BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { Heading } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import Button from "@/components/ui/Button";
import CTABox from "@/components/ui/CTABox";
import ServiceCard from "@/components/ui/ServiceCard";
import { CardGrid } from "@/components/ui/ProjectCard";
import ClientVoicesSlider from "@/components/ui/ClientVoicesSlider";
import { toVoiceItems } from "@/data/clientVoices";
import { ChevronLeft, ChevronRight, SizeIcon } from "@/components/ui/Icons";

import { COLORS, FONT, BREAKPOINTS, EASE, WIDE } from "@/styles/variables";
import type { WorkProject } from "@/data/works";
import type { Service } from "@/data/services";

gsap.registerPlugin(ScrollTrigger);

const ILLUSTRATIVE_NOTE =
  "Illustrative images from our studio library, chosen to reflect this brief — not photographs of the completed project.";

/* ── Hero facts ─────────────────────────────────────────── */

const Facts = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid ${COLORS.subtle};

  @media (max-width: ${BREAKPOINTS.sm}px) { grid-template-columns: 1fr 1fr; }

  div {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 20px 16px 0 0;
  }

  dt {
    font-family: ${FONT.urbanist};
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${COLORS.textMuted};
  }

  dd {
    margin: 0;
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: ${FONT.urbanist};
    font-size: 18px;
    font-weight: 600;
    color: ${COLORS.textPrimary};
  }

  dd a {
    color: ${COLORS.brandPink};
    text-decoration: none;
    background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
    transition: background-size 0.35s ${EASE.out};
  }
  dd a:hover { background-size: 100% 1px; }
`;

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`;

const HeroMedia = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: ${COLORS.lightGray};

  img { object-fit: cover; }
`;

/* ── Full-bleed showcase ────────────────────────────────── */

const Showcase = styled.section`
  padding: 0 16px 100px;

  @media (max-width: ${BREAKPOINTS.md}px) { padding-bottom: 60px; }
  @media (max-width: ${BREAKPOINTS.sm}px) { padding-bottom: 40px; }
`;

const ShowcaseGrid = styled.div<{ $count: number }>`
  max-width: ${WIDE.maxWidth};
  margin: 0 auto;
  display: grid;
  grid-template-columns: ${({ $count }) => ($count > 1 ? "3fr 2fr" : "1fr")};
  gap: 24px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const ShowcaseItem = styled.figure<{ $tall?: boolean }>`
  position: relative;
  margin: 0;
  overflow: hidden;
  aspect-ratio: ${({ $tall }) => ($tall ? "4 / 5" : "16 / 10")};
  background: ${COLORS.lightGray};

  img {
    object-fit: cover;
    transition: transform 0.8s ${EASE.out};
  }

  @media (hover: hover) {
    &:hover img { transform: scale(1.03); }
  }

  @media (max-width: ${BREAKPOINTS.md}px) { aspect-ratio: 4 / 3; }
`;

const ShowcaseColumn = styled.div`
  display: grid;
  gap: 24px;
  grid-auto-rows: 1fr;

  @media (max-width: ${BREAKPOINTS.md}px) {
    gap: 16px;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    grid-auto-rows: auto;
  }
`;

/* ── Related service ─────────────────────────────────── */

const ServiceSplit = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 48px;
  align-items: center;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const Scope = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  h3 {
    margin: 0;
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(26px, 3vw, 40px);
    line-height: 1.1;
    letter-spacing: -0.03em;
    text-transform: uppercase;
    color: ${COLORS.textPrimary};
  }

  ul {
    list-style: none;
    margin: 8px 0 0;
    padding: 0;
  }

  li {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 0;
    border-top: 1px solid ${COLORS.subtle};
    font-family: ${FONT.urbanist};
    font-size: 18px;
    color: ${COLORS.textPrimary};

    &::before {
      content: "";
      flex-shrink: 0;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: ${COLORS.brandPink};
    }
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    li { font-size: 16px; padding: 12px 0; }
  }
`;

/* ── Image provenance note ────────────────────────────── */

const ImageNote = styled.p`
  margin: 12px 0 0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: ${FONT.urbanist};
  font-size: 13px;
  line-height: 1.5;
  color: ${COLORS.textMuted};

  &::before {
    content: "";
    flex-shrink: 0;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${COLORS.borderInput};
  }
`;

const MediaColumn = styled.div`
  min-width: 0;
`;

const ShowcaseNote = styled(ImageNote)`
  max-width: ${WIDE.maxWidth};
  margin: 12px auto 0;
`;

/* ── Prev / next ────────────────────────────────────────── */

const Pager = styled.nav`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 767px) { grid-template-columns: 1fr; gap: 16px; }
`;

const PagerCard = styled(Link)<{ $dir: "prev" | "next" }>`
  display: grid;
  grid-template-columns: ${({ $dir }) => ($dir === "next" ? "minmax(0, 1fr) 42%" : "42% minmax(0, 1fr)")};
  min-height: 200px;
  background: ${COLORS.white};
  border: 1px solid ${COLORS.subtle};
  overflow: hidden;
  text-decoration: none;
  transition: transform 0.35s ${EASE.out}, box-shadow 0.35s ${EASE.out}, border-color 0.35s ${EASE.out};

  .media {
    position: relative;
    order: ${({ $dir }) => ($dir === "next" ? 2 : 0)};
    overflow: hidden;
    background: ${COLORS.lightGray};
  }

  .media img {
    object-fit: cover;
    transition: transform 0.8s ${EASE.out};
  }

  .body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: ${({ $dir }) => ($dir === "next" ? "flex-end" : "flex-start")};
    text-align: ${({ $dir }) => ($dir === "next" ? "right" : "left")};
    gap: 10px;
    padding: 24px;
    min-width: 0;
  }

  small {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: ${FONT.urbanist};
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${COLORS.brandPink};
  }

  strong {
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(20px, 2vw, 28px);
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: ${COLORS.textPrimary};
    transition: color 0.3s ${EASE.out};
  }

  .meta {
    font-family: ${FONT.urbanist};
    font-size: 14px;
    color: ${COLORS.textMuted};
  }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-6px);
      box-shadow: 0 16px 30px rgba(29, 31, 44, 0.12);
      border-color: ${COLORS.btnBorderLight};
    }
    &:hover img { transform: scale(1.05); }
    &:hover strong { color: ${COLORS.brandPink}; }
  }

  &:focus-visible {
    outline: 2px solid ${COLORS.brandPink};
    outline-offset: 3px;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    grid-template-columns: 112px minmax(0, 1fr);
    min-height: 128px;

    .media { order: 0; }
    .body {
      align-items: flex-start;
      text-align: left;
      padding: 16px;
    }
  }
`;

/* ── Component ──────────────────────────────────────────── */

interface ProjectDetailsProps {
  project: WorkProject;
  relatedServices: Service[];
  prev: WorkProject;
  next: WorkProject;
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

const ProjectDetails = ({ project, relatedServices, prev, next }: ProjectDetailsProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Our Works", href: "/works" },
    { label: project.title, current: true },
  ];

  // Testimonials are recorded per service, not per project — show the ones
  // from the service(s) this project was delivered under, labelled as such.
  const voices = toVoiceItems(relatedServices);
  const serviceNames = relatedServices.map((s) => s.title).join(" & ");

  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.fromTo(el, { opacity: 0, y: 32 }, {
            opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
          const img = el.querySelector("img");
          const st = { trigger: el, start: "top 90%", once: true };
          gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power3.out", scrollTrigger: st });
          if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.5, ease: "power3.out", clearProps: "transform", scrollTrigger: st });
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [project.slug]);

  const showcase = project.gallery;
  const illustrative = project.imagery === "illustrative";

  return (
    <div ref={rootRef}>
      <DetailHero breadcrumbItems={breadcrumbItems} title={project.title}>
        <HeroGrid>
          <HeroLeft>
            <HeroParagraph data-reveal>{project.description}</HeroParagraph>

            <Facts data-reveal>
              <div>
                <dt>Completed</dt>
                <dd>{project.month} {project.year}</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>
                  <SizeIcon size={16} color={COLORS.brandPink} />
                  {project.size}
                </dd>
              </div>
              {relatedServices.length > 0 && (
                <div>
                  <dt>Service</dt>
                  <dd>
                    {relatedServices.map((service, i) => (
                      <span key={service.slug}>
                        {i > 0 && ", "}
                        <Link href={`/services/${service.slug}`}>{service.title}</Link>
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </Facts>

            <ButtonRow data-reveal>
              <Button href="/contact" arrowColor="#fff">Start a Similar Project</Button>
              <Button href="/works" variant="outline" arrowColor={COLORS.brandPink}>Back to Projects</Button>
            </ButtonRow>
          </HeroLeft>

          <MediaColumn>
            <HeroMedia data-clip>
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </HeroMedia>
            {illustrative && <ImageNote>{ILLUSTRATIVE_NOTE}</ImageNote>}
          </MediaColumn>
        </HeroGrid>
      </DetailHero>

      {showcase.length > 0 && (
        <Showcase aria-label={illustrative ? "Illustrative images" : "Project photography"}>
          <ShowcaseGrid $count={showcase.length}>
            <ShowcaseItem data-clip>
              <Image src={showcase[0].src} alt={showcase[0].alt} fill sizes="(max-width: 1024px) 100vw, 60vw" />
            </ShowcaseItem>
            {showcase.length > 1 && (
              <ShowcaseColumn>
                {showcase.slice(1).map((img) => (
                  <ShowcaseItem key={img.alt} data-clip>
                    <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" />
                  </ShowcaseItem>
                ))}
              </ShowcaseColumn>
            )}
          </ShowcaseGrid>
          {illustrative && <ShowcaseNote>{ILLUSTRATIVE_NOTE}</ShowcaseNote>}
        </Showcase>
      )}

      {relatedServices.length > 0 && (
        <Block $tone="light">
          <Inner>
            <Intro data-reveal>
              <Heading>Related <span className="highlightTxt">Service</span></Heading>
              <Lead>The service this project was delivered under — see how we approach work like this.</Lead>
            </Intro>
            {relatedServices.length === 1 ? (
              <ServiceSplit>
                <ServiceCard service={relatedServices[0]} />
                <Scope data-reveal>
                  <h3>What the service covers</h3>
                  <ul>
                    {relatedServices[0].bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Scope>
              </ServiceSplit>
            ) : (
              <CardGrid $cols={3}>
                {relatedServices.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </CardGrid>
            )}
          </Inner>
        </Block>
      )}

      {voices.length > 0 && (
        <Block $tone="white">
          <Inner>
            <Intro data-reveal>
              <Heading>Client <span className="highlightTxt">Voices</span></Heading>
              <Lead>What clients say about our {serviceNames} service.</Lead>
            </Intro>
            <VoicesWrap data-reveal>
              <ClientVoicesSlider items={voices} />
            </VoicesWrap>
          </Inner>
        </Block>
      )}

      <Block $tone={voices.length > 0 ? "light" : "white"}>
        <Inner>
          <Pager aria-label="More projects">
            {([["prev", prev], ["next", next]] as const).map(([dir, item]) => (
              <PagerCard key={dir} href={`/works/${item.slug}`} $dir={dir}>
                <div className="media">
                  <Image src={item.image} alt="" fill sizes="(max-width: 480px) 112px, (max-width: 767px) 42vw, 22vw" />
                </div>
                <div className="body">
                  <small>
                    {dir === "prev" && <ChevronLeft size={14} color={COLORS.brandPink} />}
                    {dir === "prev" ? "Previous project" : "Next project"}
                    {dir === "next" && <ChevronRight size={14} color={COLORS.brandPink} />}
                  </small>
                  <strong>{item.title}</strong>
                  <span className="meta">{item.month} {item.year} · {item.size}</span>
                </div>
              </PagerCard>
            ))}
          </Pager>
        </Inner>
      </Block>

      <CTABox
        title="Have a space in mind?"
        description="Tell us about your project and we will shape a design around the way you live and work."
        buttonText="Start a Project"
        buttonLink="/contact"
      />
    </div>
  );
};

export default ProjectDetails;
