"use client";

import React from "react";
import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import { ArrowIcon } from "./Icons";

export interface BlogCardData {
  id: string;
  slug: string;
  title: string;
  publisher: string;
  date: string;
  thumbnail: string;
}

/* ── Card — uses global .card-lift for hover ── */
const Card = styled.article`
  display: flex;
  flex-direction: column;
  background: ${COLORS.white};
  overflow: hidden;
  border: 1px solid ${COLORS.subtle};
  will-change: transform;
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 320px;
  position: relative;
  overflow: hidden;

  @media (max-width: ${BREAKPOINTS.md}px) {
    height: 220px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    height: 240px;
  }

  img {
    object-fit: cover;
    object-position: center;
    transform: translateZ(0);
    transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @media (hover: hover) {
    ${Card}:hover & img {
      transform: scale(1.04);
    }
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  flex: 1;
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

const Publisher = styled.p`
  font-family: ${FONT.urbanist};
  font-size: 14px;
  font-weight: 500;
  color: ${COLORS.brandPink};
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const Separator = styled.span`
  color: ${COLORS.textMuted};
  font-size: 14px;
`;

const Date = styled.span`
  font-family: ${FONT.urbanist};
  font-size: 14px;
  font-weight: 500;
  color: ${COLORS.textMuted};
`;

const Title = styled.h3`
  font-family: ${FONT.helvetica};
  font-size: 22px;
  font-weight: 400;
  line-height: 28px;
  color: ${COLORS.textPrimary};
  margin: 0;
  letter-spacing: -0.4px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 20px;
    line-height: 26px;
  }
`;

/* ── Details button — uses global .btn-pink--outline ── */
const DetailsButton = styled(Link)`
  text-decoration: none;

  &.btn-pink--outline {
    margin-top: auto;
    padding: 10px 14px;
    gap: 60px;
    font-size: 15px;
    line-height: 22px;
    align-self: flex-start;
  }

  @media (hover: hover) {
    &.btn-pink--outline:hover {
      transform: translateY(-2px);
    }
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    &.btn-pink--outline {
      width: 100%;
      justify-content: center;
      gap: 8px;
    }
  }
`;

const TitleLink = styled(Link)`
  color: inherit;
  text-decoration: none;
  transition: color 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  @media (hover: hover) {
    &:hover { color: ${COLORS.brandPink}; }
  }
`;

/* ── Component ── */
interface BlogCardProps {
  post: BlogCardData;
  className?: string;
  ref?: React.Ref<HTMLElement>;
}

const BlogCard = React.forwardRef<HTMLElement, BlogCardProps>(
  ({ post, className }, ref) => (
    <Card ref={ref} className={`card-lift ${className ?? ""}`}>
      <ImageWrapper className="blog-img-wrapper">
        <Image
          src={post.thumbnail}
          alt={post.title}
          fill
          style={{ objectFit: "cover" }}
          sizes="(max-width: 768px) 100vw, (max-width: 1320px) 50vw, 25vw"
        />
      </ImageWrapper>

      <Content>
        <Meta>
          <Publisher>{post.publisher}</Publisher>
          <Separator>•</Separator>
          <Date>{post.date}</Date>
        </Meta>
        <Title>
          <TitleLink href={`/blog/${post.slug}`}>{post.title}</TitleLink>
        </Title>

        <DetailsButton
          href={`/blog/${post.slug}`}
          className="btn-pink btn-pink--outline"
          aria-label={`View details: ${post.title}`}
          tabIndex={-1}
        >
          View Details
          <ArrowIcon size={13} color={COLORS.brandPink} />
        </DetailsButton>
      </Content>
    </Card>
  )
);

BlogCard.displayName = "BlogCard";
export default BlogCard;