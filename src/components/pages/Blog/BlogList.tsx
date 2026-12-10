"use client";

import { useState } from "react";
import styled from "styled-components";
import { Heading } from "@/components/ui/Heading";
import BlogCard from "@/components/ui/BlogCard";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { Lead } from "@/components/ui/Lead";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import { blogs, blogCategories } from "@/data/blogs";

const CategoryFilter = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-bottom: 20px;
`;

const CategoryButton = styled.button<{ $active?: boolean }>`
  padding: 8px 20px;
  border-radius: 50px;
  border: 1px solid ${COLORS.subtle};
  background: ${({ $active }) => ($active ? COLORS.brandPink : COLORS.white)};
  color: ${({ $active }) => ($active ? COLORS.white : COLORS.textPrimary)};
  font-family: ${FONT.urbanist};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  @media (hover: hover) {
    &:hover {
      border-color: ${COLORS.brandPink};
      color: ${({ $active }) => ($active ? COLORS.white : COLORS.brandPink)};
    }
  }
`;

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const CenteredIntro = styled(Intro)`
  text-align: center;
  align-items: center;
`;

const CenteredLead = styled(Lead)`
  margin: 0 auto;
`;

const BlogList = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredBlogs =
    activeCategory === "All"
      ? blogs
      : blogs.filter((blog) => blog.category === activeCategory);

  return (
    <Block $tone="light">
      <Inner>
        <CenteredIntro>
          <Heading>
            Our <span className="highlightTxt">Blog</span>
          </Heading>
          <CenteredLead>
            Read our latest insights, design tips, and stories from the world
            of interior design — curated by our team and featured in leading
            publications.
          </CenteredLead>
        </CenteredIntro>

        <CategoryFilter>
          {blogCategories.map((category) => (
            <CategoryButton
              key={category}
              $active={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </CategoryButton>
          ))}
        </CategoryFilter>

        <BlogGrid>
          {filteredBlogs.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </BlogGrid>
      </Inner>
    </Block>
  );
};

export default BlogList;