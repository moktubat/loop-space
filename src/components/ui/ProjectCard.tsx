"use client";

import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";

import { COLORS, FONT, BREAKPOINTS, EASE } from "@/styles/variables";
import { ArrowIcon, SizeIcon } from "./Icons";
import type { WorkProject } from "@/data/works";

/*
 * Project card — image-led, information overlaid on the photograph.
 * Shares hover timing, meta typography and lift with ServiceCard so the
 * two read as one family while staying recognisably different.
 */

export const CardGrid = styled.div<{ $cols?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 2 }) => $cols}, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const Card = styled(Link)<{ $wide?: boolean }>`
  position: relative;
  display: block;
  aspect-ratio: ${({ $wide }) => ($wide ? "21 / 9" : "4 / 3")};
  overflow: hidden;
  background: ${COLORS.bgDark};
  text-decoration: none;
  isolation: isolate;
  transition: transform 0.35s ${EASE.out}, box-shadow 0.35s ${EASE.out};

  img {
    object-fit: cover;
    transition: transform 0.8s ${EASE.out};
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(to top, rgba(12, 13, 18, 0.88) 0%, rgba(12, 13, 18, 0.2) 55%, rgba(12, 13, 18, 0.05) 100%);
  }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-6px);
      box-shadow: 0 16px 30px rgba(29, 31, 44, 0.15);
    }
    &:hover img { transform: scale(1.05); }
    &:hover .arrow { transform: rotate(45deg); background: ${COLORS.brandPink}; border-color: ${COLORS.brandPink}; }
  }

  &:focus-visible {
    outline: 2px solid ${COLORS.brandPink};
    outline-offset: 3px;
  }

  @media (max-width: ${BREAKPOINTS.md}px) { aspect-ratio: ${({ $wide }) => ($wide ? "16 / 9" : "4 / 3")}; }
  @media (max-width: ${BREAKPOINTS.sm}px) { aspect-ratio: 4 / 3.4; }
`;

const Body = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding: 28px;

  @media (max-width: ${BREAKPOINTS.sm}px) { padding: 20px; }
`;

const Text = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`;

export const CardMeta = styled.span<{ $light?: boolean }>`
  font-family: ${FONT.urbanist};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ $light }) => ($light ? "rgba(255, 255, 255, 0.75)" : COLORS.brandPink)};
`;

const Title = styled.h3`
  margin: 0;
  font-family: ${FONT.helvetica};
  font-weight: 400;
  font-size: clamp(22px, 2.2vw, 32px);
  line-height: 1.1;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  color: ${COLORS.white};
`;

const Size = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: ${FONT.urbanist};
  font-size: 15px;
  color: ${COLORS.subtle};
`;

const Arrow = styled.span`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.4);
  transition: transform 0.4s ${EASE.out}, background 0.3s ${EASE.out}, border-color 0.3s ${EASE.out};
`;

interface ProjectCardProps {
  project: WorkProject;
  category?: string;
  sizes?: string;
  /** Full-width cinematic ratio — used when a single project is featured. */
  wide?: boolean;
  "data-stagger"?: string;
}

const ProjectCard = ({ project, category, sizes, wide, ...rest }: ProjectCardProps) => (
  <Card href={`/works/${project.slug}`} $wide={wide} data-stagger={rest["data-stagger"]}>
    <Image
      src={project.image}
      alt={project.imageAlt}
      fill
      sizes={sizes ?? (wide ? "100vw" : "(max-width: 640px) 100vw, 50vw")}
    />
    <Body>
      <Text>
        <CardMeta $light>
          {[category, `${project.month} ${project.year}`].filter(Boolean).join(" · ")}
        </CardMeta>
        <Title>{project.title}</Title>
        <Size>
          <SizeIcon size={16} color={COLORS.brandPink} />
          {project.size}
        </Size>
      </Text>
      <Arrow className="arrow" aria-hidden="true">
        <ArrowIcon color={COLORS.white} />
      </Arrow>
    </Body>
  </Card>
);

export default ProjectCard;
