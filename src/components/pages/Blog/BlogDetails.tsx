"use client";

import styled from "styled-components";
import Image from "next/image";
import { container } from "@/styles/mixins";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import { bodyText } from "@/styles/typography";
import { BlogPost } from "@/data/blogs";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { RelatedGrid } from "@/components/ui/RelatedGrid";
import BlogCard from "@/components/ui/BlogCard";
import { Button } from "@/components/ui/Button";

const DetailsWrapper = styled.article`
  padding: 60px 0 120px;
`;

const BreadcrumbNav = styled.div`
  ${container}
  padding: 20px 16px;
`;

const ArticleHeader = styled.header`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  padding: 40px 16px 60px;

  span {
    font-family: ${FONT.urbanist};
    color: ${COLORS.brandPink};
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  h1 {
    font-family: ${FONT.helvetica};
    font-size: 48px;
    line-height: 1.1;
    margin: 16px 0;
    color: ${COLORS.textPrimary};
    letter-spacing: -1px;
  }

  p {
    font-family: ${FONT.urbanist};
    color: ${COLORS.textMuted};
    font-size: 18px;
    line-height: 1.6;
  }

  div {
    margin-top: 16px;
    font-size: 14px;
    color: ${COLORS.textMuted};
    font-family: ${FONT.urbanist};
  }

  @media (max-width: ${BREAKPOINTS.sm}px) {
    h1 { font-size: 36px; }
    p { font-size: 16px; }
  }
`;

const FeaturedImageWrapper = styled.div`
  width: 100%;
  height: 600px;
  position: relative;
  margin: 20px 0 60px;

  @media (max-width: ${BREAKPOINTS.md}px) { height: 400px; }
`;

const ContentSection = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 16px 60px;

  h2 {
    font-family: ${FONT.helvetica};
    font-size: 32px;
    margin-bottom: 20px;
    color: ${COLORS.textPrimary};
  }
  p {
    ${bodyText}
    color: ${COLORS.textMuted};
    margin-bottom: 20px;
  }
`;

const SplitSection = styled.section<{ $reverse?: boolean }>`
  ${container}
  display: flex;
  flex-direction: ${(props) => (props.$reverse ? "row-reverse" : "row")};
  gap: 48px;
  align-items: center;
  margin-bottom: 80px;
  padding: 0 16px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex-direction: column;
    gap: 32px;
  }
`;

const SplitImageWrapper = styled.div`
  flex: 1;
  height: 500px;
  position: relative;

  @media (max-width: ${BREAKPOINTS.md}px) { width: 100%; height: 350px; }
`;

const SplitTextContent = styled.div`
  flex: 1;

  h3 {
    font-family: ${FONT.helvetica};
    font-size: 32px;
    margin-bottom: 16px;
    color: ${COLORS.textPrimary};
  }
  p {
    font-size: 18px;
    color: ${COLORS.textMuted};
    margin-bottom: 24px;
    font-family: ${FONT.urbanist};
  }
  ul {
    list-style: none;
    padding: 0;
    li {
      font-family: ${FONT.urbanist};
      font-size: 16px;
      margin-bottom: 12px;
      padding-left: 24px;
      position: relative;
      color: ${COLORS.textPrimary};
      &::before {
        content: "—";
        position: absolute;
        left: 0;
        color: ${COLORS.brandPink};
      }
    }
  }
`;

const SectionWrapper = styled.section`
  ${container}
  margin-bottom: 80px;
  padding: 0 16px;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-family: ${FONT.helvetica};
  font-size: 36px;
  margin-bottom: 40px;
  color: ${COLORS.textPrimary};
`;

const ProsConsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  background: ${COLORS.surfaceLight};
  padding: 60px;
  border-radius: 12px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 40px;
  }
`;

const ProsColumn = styled.div`
  h4 {
    font-family: ${FONT.urbanist};
    font-size: 20px;
    margin-bottom: 20px;
    color: ${COLORS.brandPink};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  ul {
    list-style: none;
    padding: 0;
    li {
      font-family: ${FONT.urbanist};
      font-size: 18px;
      margin-bottom: 16px;
      padding-left: 28px;
      position: relative;
      color: ${COLORS.textPrimary};
      &::before {
        content: "✓";
        position: absolute;
        left: 0;
        color: ${COLORS.brandPink};
        font-weight: bold;
      }
    }
  }
`;

const ConsColumn = styled(ProsColumn)`
  h4 { color: ${COLORS.textMuted}; }
  ul {
    li {
      &::before {
        content: "✗";
        color: ${COLORS.textMuted};
      }
    }
  }
`;

const TableWrapper = styled.div`
  overflow-x: auto;

  table {
    width: 100%;
    border-collapse: collapse;

    th, td {
      border: 1px solid ${COLORS.subtle};
      padding: 16px;
      text-align: left;
      font-family: ${FONT.urbanist};
      font-size: 16px;
      color: ${COLORS.textPrimary};
    }
    th {
      background: ${COLORS.bgDark};
      color: white;
      font-weight: 500;
    }
    tr:nth-child(even) { background-color: ${COLORS.surfaceLight}; }
  }
`;

const AuthorSection = styled.section`
  ${container}
  background: ${COLORS.brandPink};
  color: white;
  padding: 60px;
  border-radius: 12px;
  text-align: center;
  margin-bottom: 80px;

  @media (max-width: ${BREAKPOINTS.sm}px) { padding: 40px 20px; }

  blockquote {
    font-family: ${FONT.helvetica};
    font-size: 28px;
    font-style: italic;
    margin-bottom: 32px;
    line-height: 1.4;
  }
`;

const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;

  img {
    object-fit: cover;
    border: 2px solid white;
    flex-shrink: 0;
    width: 68px;
    height: 68px;

    @media (max-width: ${BREAKPOINTS.sm}px) { width: 64px; height: 64px; }
  }

  div {
    text-align: left;

    strong {
      display: block;
      font-size: 18px;
      margin-bottom: 4px;
      font-family: ${FONT.urbanist};
      font-weight: 600;
    }

    p {
      font-size: 14px;
      opacity: 0.9;
      font-family: ${FONT.urbanist};
      margin: 0;
    }
  }
`;

const CTASection = styled.section`
  background: ${COLORS.bgDark};
  color: white;
  padding: 80px 16px;
  text-align: center;
  margin-bottom: 80px;

  h2 {
    font-family: ${FONT.helvetica};
    font-size: 40px;
    margin-bottom: 16px;
  }
  p {
    font-size: 18px;
    margin-bottom: 32px;
    color: ${COLORS.subtle};
    font-family: ${FONT.urbanist};
  }
`;

interface BlogDetailsProps {
  blog: BlogPost;
  relatedPosts: BlogPost[];
}

const BlogDetails = ({ blog, relatedPosts }: BlogDetailsProps) => {
  return (
    <DetailsWrapper>
      <BreadcrumbNav>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: blog.category, current: true },
          ]}
        />
      </BreadcrumbNav>

      <ArticleHeader>
        <span>{blog.category}</span>
        <h1>{blog.title}</h1>
        <p>{blog.excerpt}</p>
        <div>
          {blog.author} · {blog.date} · {blog.readingTime}
        </div>
      </ArticleHeader>

      <FeaturedImageWrapper>
        <Image
          src={blog.featuredImage}
          alt={blog.title}
          fill
          priority
          style={{ objectFit: "cover" }}
          sizes="(max-width: 768px) 100vw, 100vw"
        />
      </FeaturedImageWrapper>

      <ContentSection>
        <h2>Introduction</h2>
        {blog.introduction.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </ContentSection>

      <SplitSection>
        <SplitImageWrapper>
          <Image
            src={blog.designPrinciples.image}
            alt={blog.designPrinciples.title}
            fill
            style={{ objectFit: "cover" }}
            sizes="50vw"
          />
        </SplitImageWrapper>
        <SplitTextContent>
          <h3>{blog.designPrinciples.title}</h3>
          <p>{blog.designPrinciples.description}</p>
          <ul>
            {blog.designPrinciples.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </SplitTextContent>
      </SplitSection>

      <SplitSection $reverse>
        <SplitImageWrapper>
          <Image
            src={blog.lightingTextures.image}
            alt={blog.lightingTextures.title}
            fill
            style={{ objectFit: "cover" }}
            sizes="50vw"
          />
        </SplitImageWrapper>
        <SplitTextContent>
          <h3>{blog.lightingTextures.title}</h3>
          <p>{blog.lightingTextures.description}</p>
          <ul>
            {blog.lightingTextures.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </SplitTextContent>
      </SplitSection>

      <SectionWrapper>
        <SectionTitle>Pros &amp; Cons</SectionTitle>
        <ProsConsGrid>
          <ProsColumn>
            <h4>Pros</h4>
            <ul>
              {blog.pros.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </ProsColumn>
          <ConsColumn>
            <h4>Cons</h4>
            <ul>
              {blog.cons.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </ConsColumn>
        </ProsConsGrid>
      </SectionWrapper>

      <SectionWrapper>
        <SectionTitle>Material Comparison</SectionTitle>
        <TableWrapper>
          <table>
            <thead>
              <tr>
                {blog.comparison.headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {blog.comparison.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrapper>
      </SectionWrapper>

      <SectionWrapper>
        <AuthorSection>
          <blockquote>“{blog.takeaway}”</blockquote>
          <AuthorInfo>
            <Image src={blog.authorImage} alt={blog.author} width={68} height={68} />
            <div>
              <strong>{blog.author}</strong>
              <p>{blog.authorBio}</p>
            </div>
          </AuthorInfo>
        </AuthorSection>
      </SectionWrapper>

      <CTASection>
        <h2>Enjoyed this article?</h2>
        <p>Explore more ideas for your next interior transformation.</p>
        <Button href="/services" arrow arrowColor="#fff">
          Explore Our Services
        </Button>
      </CTASection>

      <SectionWrapper>
        <SectionTitle>Related Posts</SectionTitle>

        <RelatedGrid $cols={4}>
          {relatedPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </RelatedGrid>
      </SectionWrapper>
    </DetailsWrapper>
  );
};

export default BlogDetails;