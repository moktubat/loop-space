"use client";

import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";

import { COLORS, FONT, BREAKPOINTS, EASE } from "@/styles/variables";
import { ArrowIcon } from "./Icons";
import { CardMeta } from "./ProjectCard";
import type { Service } from "@/data/services";

/*
 * Service card — image above, explanatory body below. Same hover lift,
 * image zoom, easing and meta label as ProjectCard; different layout
 * because a service is explained, a project is shown.
 */

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${COLORS.white};
  border: 1px solid ${COLORS.subtle};
  overflow: hidden;
  text-decoration: none;
  transition: transform 0.35s ${EASE.out}, box-shadow 0.35s ${EASE.out}, border-color 0.35s ${EASE.out};

  @media (hover: hover) {
    &:hover {
      transform: translateY(-6px);
      box-shadow: 0 16px 30px rgba(29, 31, 44, 0.12);
      border-color: ${COLORS.btnBorderLight};
    }
    &:hover img { transform: scale(1.05); }
    &:hover .more svg { transform: rotate(45deg); }
  }

  &:focus-visible {
    outline: 2px solid ${COLORS.brandPink};
    outline-offset: 3px;
  }
`;

const Media = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: ${COLORS.lightGray};

  img {
    object-fit: cover;
    transition: transform 0.8s ${EASE.out};
  }
`;

const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 24px;

  @media (max-width: ${BREAKPOINTS.sm}px) { padding: 20px; }

  h3 {
    margin: 0;
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(22px, 2vw, 26px);
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: ${COLORS.textPrimary};
  }

  p {
    margin: 0;
    font-family: ${FONT.urbanist};
    font-size: 16px;
    line-height: 1.6;
    color: ${COLORS.textMuted};
  }

  .more {
    margin-top: auto;
    padding-top: 8px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: ${FONT.urbanist};
    font-size: 15px;
    font-weight: 600;
    color: ${COLORS.brandPink};
  }

  .more svg { transition: transform 0.4s ${EASE.out}; }
`;

interface ServiceCardProps {
  service: Service;
  meta?: string;
  "data-stagger"?: string;
}

const ServiceCard = ({ service, meta = "Service", ...rest }: ServiceCardProps) => (
  <Card href={`/services/${service.slug}`} data-stagger={rest["data-stagger"]}>
    <Media>
      <Image
        src={service.cardImage}
        alt={service.hero.imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
    </Media>
    <Body>
      <CardMeta>{meta}</CardMeta>
      <h3>{service.title}</h3>
      <p>{service.excerpt}</p>
      <span className="more">
        Explore Service
        <ArrowIcon color={COLORS.brandPink} />
      </span>
    </Body>
  </Card>
);

export default ServiceCard;
