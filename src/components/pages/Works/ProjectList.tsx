"use client";

import { useRef, useLayoutEffect } from "react";
import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Heading } from "@/components/ui/Heading";
import { SizeIcon } from "@/components/ui/Icons";
import Button from "@/components/ui/Button";
import { container } from "@/styles/mixins";
import { bodyText } from "@/styles/typography";
import { COLORS, FONT, BREAKPOINTS, EASE } from "@/styles/variables";
import { worksProjects } from "@/data/works";
import { services } from "@/data/services";

gsap.registerPlugin(ScrollTrigger);

/* ── Layout ─────────────────────────────────────────────── */

const Section = styled.section`
  padding: 100px 16px;

  @media (max-width: ${BREAKPOINTS.md}px) { padding: 60px 16px; }
  @media (max-width: ${BREAKPOINTS.sm}px) { padding: 40px 16px; }
`;

const Wrapper = styled.div`
  ${container}
  display: flex;
  flex-direction: column;
  gap: 64px;

  @media (max-width: ${BREAKPOINTS.sm}px) { gap: 40px; }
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

const Note = styled.p`
  margin: 0;
  font-family: ${FONT.urbanist};
  font-size: 14px;
  color: ${COLORS.textMuted};
`;

const List = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
`;

/* ── Row ────────────────────────────────────────────────── */

const Row = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: 150px 363px 1fr;
  gap: 24px;
  align-items: start;
  padding: 32px 0;

  @media (max-width: ${BREAKPOINTS.lg}px) {
    grid-template-columns: 300px 1fr;
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 24px 0;
    border-bottom: 1px solid ${COLORS.subtle};

    &:last-child { border-bottom: none; }
  }
`;

const DateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px;
  border-radius: 4px;
  background: ${COLORS.subtle};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.textPrimary};

  @media (max-width: ${BREAKPOINTS.lg}px) {
    position: absolute;
    top: 48px;
    left: 16px;
    z-index: 2;
    gap: 8px;
    background: ${COLORS.brandPink};
    color: ${COLORS.white};
  }

  @media (max-width: ${BREAKPOINTS.md}px) { top: 40px; }
`;

const Media = styled(Link)`
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 363 / 238;
  border: 4px solid ${COLORS.subtle};
  border-radius: 12px;
  overflow: hidden;
  background: ${COLORS.lightGray};
  transition: border-color 0.35s ${EASE.out};

  img {
    object-fit: cover;
    border-radius: 8px;
    transition: transform 0.8s ${EASE.out};
  }

  @media (hover: hover) {
    &:hover { border-color: ${COLORS.brandPink}; }
    &:hover img { transform: scale(1.05); }
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    aspect-ratio: 16 / 10;
    border: none;
  }
`;

const MediaWrap = styled.div`
  position: relative;
  min-width: 0;
`;

const Info = styled.div`
  display: grid;
  grid-template-columns: 1fr minmax(0, 338px);
  gap: 24px;
  padding: 20px 0 8px;
  border-top: 1px solid ${COLORS.subtle};
  min-width: 0;

  @media (max-width: ${BREAKPOINTS.lg}px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    border-top: none;
    padding: 0;
  }
`;

const InfoMain = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  min-width: 0;

  @media (max-width: ${BREAKPOINTS.md}px) { gap: 16px; }
`;

const Category = styled.span`
  font-family: ${FONT.urbanist};
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${COLORS.brandPink};
`;

const Title = styled.h3`
  margin: 0;
  font-family: ${FONT.helvetica};
  font-size: clamp(24px, 2.6vw, 36px);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  color: ${COLORS.textPrimary};
  max-width: 14ch;

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s ${EASE.out};
  }
  a:hover { color: ${COLORS.brandPink}; }

  @media (max-width: ${BREAKPOINTS.md}px) { max-width: none; }
`;

const InfoAside = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SizeLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: ${FONT.urbanist};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.textPrimary};

  strong { font-weight: 600; }
  svg { flex-shrink: 0; }
`;

const Desc = styled.p`
  margin: 0;
  font-family: ${FONT.urbanist};
  font-size: 16px;
  line-height: 1.6;
  color: ${COLORS.textMuted};
`;

const Footer = styled.div`
  display: flex;
  justify-content: center;
`;

/* ── Component ──────────────────────────────────────────── */

interface ProjectListProps {
  /** Show the "Explore More" link to /works (used on the homepage). */
  showExplore?: boolean;
  /** Show only the first N projects. */
  limit?: number;
}

const serviceTitle = (slug: string) => services.find((s) => s.slug === slug)?.title;

const ProjectList = ({ showExplore = false, limit }: ProjectListProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const projects = limit ? worksProjects.slice(0, limit) : worksProjects;

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-project-media]").forEach((el) => {
          const img = el.querySelector("img");
          const st = { trigger: el, start: "top 88%", once: true };
          gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.out", scrollTrigger: st });
          if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.4, ease: "power3.out", clearProps: "transform", scrollTrigger: st });
        });

        gsap.utils.toArray<HTMLElement>("[data-project-info]").forEach((el) => {
          gsap.fromTo(el, { opacity: 0, y: 30 }, {
            opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef}>
      <Wrapper>
        <IntroBlock>
          <Heading>
            OUR <span className="highlightTxt">WORKS</span>
          </Heading>
          <Description>
            We take pride in delivering exceptional interior solutions tailored
            to each client&apos;s preferences. From luxurious residential
            interiors to functional office spaces.
          </Description>
          {projects.some((p) => p.imagery === "illustrative") && (
            <Note>Project images are illustrative, selected from our studio library.</Note>
          )}
        </IntroBlock>

        <List>
          {projects.map((project, i) => {
            const href = `/works/${project.slug}`;
            const category = project.services.map(serviceTitle).filter(Boolean).join(" · ");

            return (
              <Row key={project.id}>
                <DateBadge>
                  <span>{project.month}</span>
                  <span>{project.year}</span>
                </DateBadge>

                <MediaWrap>
                  <Media href={href} aria-label={`View ${project.title}`} tabIndex={-1} data-project-media>
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 363px"
                      priority={i === 0}
                    />
                  </Media>
                </MediaWrap>

                <Info data-project-info>
                  <InfoMain>
                    {category && <Category>{category}</Category>}
                    <Title>
                      <Link href={href}>{project.title}</Link>
                    </Title>
                    <Button href={href} variant="outline" arrowColor={COLORS.brandPink}>
                      View Project
                    </Button>
                  </InfoMain>

                  <InfoAside>
                    <SizeLabel>
                      <SizeIcon size={19} color={COLORS.brandPink} />
                      Size: <strong>{project.size}</strong>
                    </SizeLabel>
                    <Desc>{project.description}</Desc>
                  </InfoAside>
                </Info>
              </Row>
            );
          })}
        </List>

        {showExplore && (
          <Footer>
            <Button href="/works" arrowColor="#fff">
              Explore More
            </Button>
          </Footer>
        )}
      </Wrapper>
    </Section>
  );
};

export default ProjectList;
