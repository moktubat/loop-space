"use client";

import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { COLORS, BREAKPOINTS, FONT } from "@/styles/variables";
import styled from "styled-components";

const Section = styled.section`
  padding: 100px 16px;

  @media (max-width: ${BREAKPOINTS.md}px) { padding: 60px 16px; }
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
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${`0 14px 28px rgba(29, 31, 44, 0.08)`};
    border-color: ${COLORS.brandPink};
  }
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
  font-size: 30px;
  font-weight: 600;
  line-height: 36px;
  color: ${COLORS.textPrimary};
  margin: 0;
`;

const JobTags = styled.div`
  font-family: ${FONT.urbanist};
  font-size: 18px;
  font-weight: 500;
  line-height: 28px;
  color: ${COLORS.textMuted};
  display: flex;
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
  gap: 56px;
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
  align-items: flex-end;
  gap: 4px;
`;

const Buttons = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 12px;
  align-items: center;
`;

const ActionButton = styled(Link)`
  &.btn-pink--outline {
    width: 172px;
    padding: 12px 16px;
    font-size: 18px;
    text-decoration: none;
    gap: 0;
  }
`;

const ApplyButton = styled(ActionButton)``;

const JobBottom = styled.div`
  font-family: ${FONT.urbanist};
  font-size: 20px;
  font-weight: 400;
  line-height: 28px;
  color: ${COLORS.textMuted};
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${COLORS.subtle};
`;

const OpenPositions = () => {
  const jobs = [
    { slug: "interior-designer", title: "Interior Designer", tags: ["Design", "Onsite", "Full Time"], salary: "$700 - $1000", salaryPeriod: "/Month", deadline: "21 Nov 2025", description: "Join us as an Interior Designer! Create innovative and functional spaces for residential and commercial projects. Apply now!" },
    { slug: "project-manager", title: "Project Manager", tags: ["Design", "Onsite", "Full Time"], salary: "$1000 - $1500", salaryPeriod: "/Month", deadline: "21 Nov 2025", description: "Join us as a Project Manager! Lead interior design projects, ensuring quality and timely delivery. Apply now!" },
    { slug: "3d-visualizer", title: "3D Visualizer", tags: ["Design", "Onsite", "Full Time"], salary: "$600 - $800", salaryPeriod: "/Month", deadline: "21 Nov 2025", description: "Join us as a 3D Visualizer! Create stunning 3D renderings and bring interior designs to life. Apply now!" },
  ];

  return (
    <Section>
      <Wrapper>
        <Intro>
          <Heading>
            OPEN <span className="highlightTxt">POSITIONS</span>
          </Heading>
        </Intro>

        {jobs.map((job, idx) => (
          <JobCard key={idx}>
            <JobTop>
              <JobLeft>
                <JobTitle>{job.title}</JobTitle>
                <JobTags>
                  {job.tags.map((tag, i) => (
                    <Tag key={i}>{tag}</Tag>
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
                <ActionButton href={`/career/${job.slug}`} className="btn-pink btn-pink--outline">
                  Details
                </ActionButton>
                <ApplyButton href="/contact" className="btn-pink">
                  Apply Now
                </ApplyButton>
              </Buttons>
            </JobTop>

            <Divider />

            <JobBottom>{job.description}</JobBottom>
          </JobCard>
        ))}
      </Wrapper>
    </Section>
  );
};

export default OpenPositions;