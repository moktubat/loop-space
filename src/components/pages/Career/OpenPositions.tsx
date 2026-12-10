"use client";

import { useState } from "react";
import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { Intro } from "@/components/ui/Block";
import Button from "@/components/ui/Button";
import CareerApplyModal from "./CareerApplyModal";
import { careers } from "@/data/career";
import { COLORS, BREAKPOINTS, FONT, EASE } from "@/styles/variables";
import styled from "styled-components";

const Section = styled.section`
  padding: 100px 16px;

  @media (max-width: ${BREAKPOINTS.md}px) { padding: 60px 16px; }
  @media (max-width: ${BREAKPOINTS.sm}px) { padding: 40px 16px; }
`;

const Wrapper = styled.div`
  max-width: 1320px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

const JobCard = styled.article`
  background: ${COLORS.surfaceLight};
  border: 1px solid ${COLORS.subtle};
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  transition: transform 0.35s ${EASE.out}, box-shadow 0.35s ${EASE.out}, border-color 0.35s ${EASE.out};

  @media (hover: hover) {
    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 14px 28px rgba(29, 31, 44, 0.08);
      border-color: ${COLORS.btnBorderLight};
    }
  }

  @media (max-width: ${BREAKPOINTS.sm}px) { padding: 20px; gap: 20px; }
`;

const JobTop = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
`;

const JobLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const JobTitle = styled.h3`
  font-family: ${FONT.urbanist};
  font-size: clamp(24px, 2.4vw, 30px);
  font-weight: 600;
  line-height: 1.2;

  a { color: inherit; text-decoration: none; transition: color 0.3s ${EASE.out}; }
  @media (hover: hover) { a:hover { color: ${COLORS.brandPink}; } }
  color: ${COLORS.textPrimary};
  margin: 0;
`;

const JobTags = styled.div`
  font-family: ${FONT.urbanist};
  font-size: clamp(16px, 1.4vw, 18px);
  font-weight: 500;
  line-height: 28px;
  color: ${COLORS.textMuted};
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
`;

const Tag = styled.span`
  &:not(:last-child)::after {
    content: "|";
    margin-left: 8px;
    color: ${COLORS.subtle};
  }
`;

const JobMeta = styled.div`
  display: flex;
  gap: 16px 56px;
  margin-top: 12px;
  flex-wrap: wrap;
`;

const MetaLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const MetaLabel = styled.span`
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  color: ${COLORS.textMuted};
`;

const MetaValue = styled.div`
  font-family: ${FONT.urbanist};
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  color: ${COLORS.textPrimary};

  span {
    font-weight: 400;
    font-size: 16px;
  }
`;

const MetaRight = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
  align-items: flex-start;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    width: 100%;
    flex-direction: column;
  }
`;

const JobBottom = styled.div`
  font-family: ${FONT.urbanist};
  font-size: clamp(16px, 1.5vw, 18px);
  font-weight: 400;
  line-height: 1.6;
  color: ${COLORS.textMuted};
  margin: 0;
`;

const Divider = styled.hr`
  margin: 0;
  border: none;
  border-top: 1px solid ${COLORS.subtle};
`;

const OpenPositions = () => {
  const [applyFor, setApplyFor] = useState<string | null>(null);

  return (
    <Section>
      <Wrapper>
        <Intro>
          <Heading>
            OPEN <span className="highlightTxt">POSITIONS</span>
          </Heading>
        </Intro>

        {careers.map((job) => (
          <JobCard key={job.id}>
            <JobTop>
              <JobLeft>
                <JobTitle>
                  <Link href={`/career/${job.slug}`}>{job.title}</Link>
                </JobTitle>
                <JobTags>
                  {[job.workplace, job.type, job.experience].map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </JobTags>
                <JobMeta>
                  <MetaLeft>
                    <MetaLabel>Salary</MetaLabel>
                    <MetaValue>
                      {job.salary} <span>{job.salaryPeriod}</span>
                    </MetaValue>
                  </MetaLeft>
                  <MetaRight>
                    <MetaLabel>Deadline</MetaLabel>
                    <MetaValue>{job.deadline}</MetaValue>
                  </MetaRight>
                </JobMeta>
              </JobLeft>
              <Buttons>
                <Button href={`/career/${job.slug}`} variant="outline" arrowColor={COLORS.brandPink}>
                  Details
                </Button>
                <Button onClick={() => setApplyFor(job.title)} arrowColor="#fff">
                  Apply Now
                </Button>
              </Buttons>
            </JobTop>

            <Divider />

            <JobBottom>{job.hero.description}</JobBottom>
          </JobCard>
        ))}
      </Wrapper>

      <CareerApplyModal
        isOpen={applyFor !== null}
        onClose={() => setApplyFor(null)}
        jobTitle={applyFor ?? undefined}
      />
    </Section>
  );
};

export default OpenPositions;
