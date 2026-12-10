"use client";

import React from "react";
import styled from "styled-components";
import Image from "next/image";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import { Stars } from "./Icons";

/* ── Card ── */
export const Card = styled.blockquote`
  margin: 0;
  padding: 28px;
  background: ${COLORS.surfaceLight};
  border: 1px solid ${COLORS.subtle};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 20px;
  }

  p {
    margin: 12px 0 0;
    font-family: ${FONT.urbanist};
    font-size: 20px;
    line-height: 28px;
    color: ${COLORS.textMuted};

    @media (max-width: ${BREAKPOINTS.sm}px) {
      font-size: 16px;
      line-height: 24px;
    }
  }
`;

/* ── Footer (author row) ── */
const Footer = styled.footer`
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 24px;
  border-top: 1px solid ${COLORS.subtle};

  img {
    flex-shrink: 0;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    object-fit: cover;
  }

  strong {
    display: block;
    font-family: ${FONT.urbanist};
    font-size: 20px;
    font-weight: 600;
    color: ${COLORS.textPrimary};
  }

  div > span {
    font-family: ${FONT.urbanist};
    font-size: 16px;
    color: ${COLORS.textMuted};
  }
`;

/* ── Monogram avatar — used when no client photo is on record ── */
const Monogram = styled.span`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${COLORS.accent};
  color: ${COLORS.white};
  font-family: ${FONT.urbanist};
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.04em;
`;

const initials = (text: string) =>
    text
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("");

/* ── Grid wrapper ── */
export const TestimonialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

/* ── Data interface ── */
export interface TestimonialData {
    /** Omitted when the client has not been named. */
    name?: string;
    role: string;
    quote: string;
    image?: string;
    rating: number;
}

/* ── Component ── */
interface TestimonialCardProps {
    testimonial: TestimonialData;
    "data-stagger"?: string;
}

const TestimonialCard = ({
    testimonial: t,
    ...rest
}: TestimonialCardProps) => (
    <Card data-stagger={rest["data-stagger"]}>
        <div>
            <Stars rating={t.rating} />
            <p>{t.quote}</p>
        </div>
        <Footer>
            {t.image ? (
                <Image src={t.image} alt="" width={56} height={56} />
            ) : (
                <Monogram aria-hidden="true">{initials(t.name ?? t.role)}</Monogram>
            )}
            <div>
                {t.name ? (
                    <>
                        <strong>{t.name}</strong>
                        <span>{t.role}</span>
                    </>
                ) : (
                    <strong>{t.role}</strong>
                )}
            </div>
        </Footer>
    </Card>
);

export default TestimonialCard;