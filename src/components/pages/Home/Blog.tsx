"use client";

import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import { Heading } from "@/components/ui/Heading";
import BlogCard from "@/components/ui/BlogCard";
import { container } from "@/styles/mixins";
import { COLORS, BREAKPOINTS } from "@/styles/variables";
import { bodyText } from "@/styles/typography";

import { blogs } from "@/data/blogs";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Styled Components */

const BlogSection = styled.section`
  background-color: ${COLORS.surfaceLight};
  padding: 100px 16px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    padding: 60px 16px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 40px 16px;
  }
`;

const BlogContainer = styled.div`
  ${container};
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const IntroBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 10px;
`;

const DescriptionText = styled.p`
  ${bodyText};
  max-width: 900px;
  color: ${COLORS.textMuted};
  margin: 0;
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

/* Component */

const Blog = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const intro = sectionRef.current?.querySelector(".intro-animate");
      const cards = cardsRef.current.filter(Boolean) as HTMLElement[];

      if (intro) {
        gsap.fromTo(
          intro,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: "power3.out", immediateRender: false,
            scrollTrigger: { trigger: intro, start: "top 85%" }
          }
        );
      }

      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power3.out", immediateRender: false,
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
        }
      );

      const imageWrappers = gsap.utils.toArray<HTMLElement>(".blog-img-wrapper");
      imageWrappers.forEach((wrapper) => {
        gsap.fromTo(
          wrapper,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power3.out", immediateRender: false,
            scrollTrigger: { trigger: wrapper, start: "top 85%", toggleActions: "play none none reverse" }
          }
        );
        const img = wrapper.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.03 },
            {
              scale: 1, duration: 1.2, ease: "power3.out", immediateRender: false,
              scrollTrigger: { trigger: wrapper, start: "top 85%", toggleActions: "play none none reverse" }
            }
          );
        }
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <BlogSection ref={sectionRef}>
      <BlogContainer>
        <IntroBlock>
          <Heading className="intro-animate">
            Latest <span className="highlightTxt">Blog</span>
          </Heading>
          <DescriptionText className="intro-animate">
            Read our latest insights, design tips, and stories from the world
            of interior design — curated by our team and featured in leading
            publications.
          </DescriptionText>
        </IntroBlock>

        <BlogGrid>
          {blogs.map((post, index) => (
            <BlogCard
              key={post.id}
              post={post}
              ref={(el) => { if (el) cardsRef.current[index] = el; }}
            />
          ))}
        </BlogGrid>
      </BlogContainer>
    </BlogSection>
  );
};

export default Blog;