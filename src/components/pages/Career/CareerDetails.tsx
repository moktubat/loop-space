"use client";

import { useState } from "react";
import styled from "styled-components";
import Link from "next/link";

import { container } from "@/styles/mixins";
import { COLORS, FONT, BREAKPOINTS, EASE } from "@/styles/variables";
import { Heading } from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import FAQ from "@/components/ui/FAQ";
import Breadcrumb from "@/components/ui/Breadcrumb";
import type { CareerJob } from "@/data/career";
import CareerApplyModal from "./CareerApplyModal";

/* ── Header ─────────────────────────────────────────────── */

const HeaderSection = styled.section`
  padding: 24px 16px 64px;
  border-bottom: 1px solid ${COLORS.subtle};

  @media (max-width: ${BREAKPOINTS.md}px) { padding-bottom: 48px; }
`;

const HeaderInner = styled.div`
  ${container}
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Eyebrow = styled.p`
  margin: 16px 0 0;
  font-family: ${FONT.urbanist};
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${COLORS.brandPink};
`;

const JobTitle = styled.h1`
  margin: 0;
  font-family: ${FONT.helvetica};
  font-weight: 400;
  font-size: clamp(44px, 8vw, 112px);
  line-height: 0.95;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  color: ${COLORS.textPrimary};
`;

const HeroText = styled.p`
  margin: 0;
  max-width: 720px;
  font-family: ${FONT.urbanist};
  font-size: clamp(17px, 1.6vw, 20px);
  line-height: 1.6;
  color: ${COLORS.textMuted};
`;

const Facts = styled.dl`
  margin: 8px 0 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid ${COLORS.subtle};

  @media (max-width: 640px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }

  div {
    padding: 20px 16px 0 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  dt {
    font-family: ${FONT.urbanist};
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${COLORS.textMuted};
  }

  dd {
    margin: 0;
    font-family: ${FONT.urbanist};
    font-size: 18px;
    font-weight: 600;
    color: ${COLORS.textPrimary};

    small { font-weight: 400; color: ${COLORS.textMuted}; }
  }
`;

const HeaderActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  margin-top: 8px;
`;

const QuietLink = styled(Link)`
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 600;
  color: ${COLORS.textPrimary};
  text-decoration: none;
  background: linear-gradient(currentColor, currentColor) 0 100% / 100% 1px no-repeat;
  padding-bottom: 2px;
  transition: color 0.3s ${EASE.out}, background-size 0.35s ${EASE.out};

  @media (hover: hover) {
    &:hover { color: ${COLORS.brandPink}; }
  }
`;

/* ── Body ───────────────────────────────────────────────── */

const BodySection = styled.section`
  padding: 80px 16px 100px;

  @media (max-width: ${BREAKPOINTS.md}px) { padding: 56px 16px 64px; }
`;

const BodyGrid = styled.div`
  ${container}
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 80px;
  align-items: start;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 1fr;
    gap: 48px;
  }
`;

const Main = styled.div`
  display: flex;
  flex-direction: column;
  gap: 64px;
  max-width: 760px;

  @media (max-width: ${BREAKPOINTS.sm}px) { gap: 48px; }
`;

const ContentBlock = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  scroll-margin-top: 24px;

  h2 {
    margin: 0;
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(26px, 2.6vw, 34px);
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: ${COLORS.textPrimary};
  }

  > p {
    margin: 0;
    font-family: ${FONT.urbanist};
    font-size: 17px;
    line-height: 1.7;
    color: ${COLORS.textMuted};
  }
`;

const OverviewLead = styled.p`
  margin: 0;
  font-family: ${FONT.urbanist};
  font-size: 20px !important;
  font-weight: 600;
  color: ${COLORS.textPrimary} !important;
`;

const RuledList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  counter-reset: item;

  li {
    counter-increment: item;
    display: grid;
    grid-template-columns: 40px minmax(0, 1fr);
    gap: 8px;
    padding: 20px 0;
    border-top: 1px solid ${COLORS.subtle};

    &:last-child { border-bottom: 1px solid ${COLORS.subtle}; }

    &::before {
      content: counter(item, decimal-leading-zero);
      font-family: ${FONT.urbanist};
      font-size: 14px;
      font-weight: 600;
      line-height: 26px;
      color: ${COLORS.brandPink};
    }
  }

  h3 {
    margin: 0 0 4px;
    font-family: ${FONT.urbanist};
    font-size: 18px;
    font-weight: 600;
    line-height: 26px;
    color: ${COLORS.textPrimary};
  }

  p {
    margin: 0;
    font-family: ${FONT.urbanist};
    font-size: 16px;
    line-height: 1.6;
    color: ${COLORS.textMuted};
  }
`;

const BenefitList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 32px;

  @media (max-width: 640px) { grid-template-columns: 1fr; }

  li {
    padding: 20px 0;
    border-top: 1px solid ${COLORS.subtle};
  }

  h3 {
    margin: 0 0 4px;
    font-family: ${FONT.urbanist};
    font-size: 18px;
    font-weight: 600;
    color: ${COLORS.textPrimary};
  }

  p {
    margin: 0;
    font-family: ${FONT.urbanist};
    font-size: 16px;
    line-height: 1.6;
    color: ${COLORS.textMuted};
  }
`;

/* ── Sticky apply panel (desktop) ───────────────────────── */

const Aside = styled.aside`
  position: sticky;
  top: 24px;

  @media (max-width: ${BREAKPOINTS.md}px) { position: static; }
`;

const ApplyPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 28px;
  background: ${COLORS.surfaceLight};
  border: 1px solid ${COLORS.subtle};

  h2 {
    margin: 0;
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: 24px;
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

  .deadline {
    font-size: 14px;
    strong { color: ${COLORS.textPrimary}; }
  }

  > a, > button { width: 100%; }
`;

/* ── Related ────────────────────────────────────────────── */

const RelatedSection = styled.section`
  padding: 80px 16px 100px;
  background: ${COLORS.surfaceLight};

  @media (max-width: ${BREAKPOINTS.md}px) { padding: 56px 16px 120px; }
`;

const RelatedInner = styled.div`
  ${container}
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const RelatedList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid ${COLORS.subtle};
`;

const RelatedRow = styled(Link)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 32px;
  padding: 24px 0;
  border-bottom: 1px solid ${COLORS.subtle};
  text-decoration: none;

  h3 {
    margin: 0;
    font-family: ${FONT.helvetica};
    font-weight: 400;
    font-size: clamp(22px, 2.4vw, 32px);
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: ${COLORS.textPrimary};
    transition: color 0.3s ${EASE.out};
  }

  .meta {
    font-family: ${FONT.urbanist};
    font-size: 15px;
    color: ${COLORS.textMuted};
    white-space: nowrap;
  }

  svg { transition: transform 0.4s ${EASE.out}; }

  @media (hover: hover) {
    &:hover h3 { color: ${COLORS.brandPink}; }
    &:hover svg { transform: rotate(45deg); }
  }

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 8px 16px;
    .meta { grid-column: 1; grid-row: 2; white-space: normal; }
    svg { grid-column: 2; grid-row: 1 / 3; }
  }
`;

/* ── Sticky mobile apply bar ────────────────────────────── */

const MobileBar = styled.div`
  display: none;

  @media (max-width: ${BREAKPOINTS.md}px) {
    display: flex;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 900;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
    background: ${COLORS.white};
    border-top: 1px solid ${COLORS.subtle};
    box-shadow: 0 -8px 20px rgba(29, 31, 44, 0.08);
  }

  div {
    min-width: 0;
    font-family: ${FONT.urbanist};
    line-height: 1.2;

    strong { display: block; font-size: 15px; color: ${COLORS.textPrimary}; }
    span { font-size: 13px; color: ${COLORS.textMuted}; }
  }

  > a, > button { width: auto; flex-shrink: 0; }
`;

/* ── Component ──────────────────────────────────────────── */

interface CareerDetailsProps {
  job: CareerJob;
  relatedJobs: CareerJob[];
}

const CareerDetails = ({ job, relatedJobs }: CareerDetailsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Career", href: "/career" },
    { label: job.title, current: true },
  ];

  return (
    <>
      <HeaderSection>
        <HeaderInner>
          <Breadcrumb items={breadcrumbItems} />

          <Eyebrow>
            We&apos;re hiring · {job.workplace} · {job.location}
          </Eyebrow>
          <JobTitle>{job.title}</JobTitle>
          <HeroText>{job.hero.description}</HeroText>

          <Facts>
            <div>
              <dt>Salary</dt>
              <dd>{job.salary} <small>{job.salaryPeriod}</small></dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>{job.experience}</dd>
            </div>
            <div>
              <dt>Job Type</dt>
              <dd>{job.type}</dd>
            </div>
            <div>
              <dt>Apply Before</dt>
              <dd>{job.deadline}</dd>
            </div>
          </Facts>

          <HeaderActions>
            <Button onClick={openModal} arrowColor="#fff">
              {job.cta.buttonText}
            </Button>
            <QuietLink href="/career">All positions</QuietLink>
          </HeaderActions>
        </HeaderInner>
      </HeaderSection>

      <BodySection>
        <BodyGrid>
          <Main>
            <ContentBlock id="overview">
              <h2>Overview</h2>
              <OverviewLead>{job.overview.heading}</OverviewLead>
              {job.overview.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </ContentBlock>

            <ContentBlock id="responsibilities">
              <h2>Responsibilities</h2>
              <RuledList>
                {job.responsibilities.map((item, i) => (
                  <li key={`${item.title}-${i}`}>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </RuledList>
            </ContentBlock>

            <ContentBlock id="requirements">
              <h2>Requirements</h2>
              <RuledList>
                {job.requirements.map((item, i) => (
                  <li key={`${item.title}-${i}`}>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </RuledList>
            </ContentBlock>

            <ContentBlock id="benefits">
              <h2>Perks &amp; Benefits</h2>
              <BenefitList>
                {job.benefits.map((item, i) => (
                  <li key={`${item.title}-${i}`}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </li>
                ))}
              </BenefitList>
            </ContentBlock>

            <ContentBlock id="faq">
              <h2>Common Questions</h2>
              <FAQ items={job.faqs} defaultOpen={0} />
            </ContentBlock>
          </Main>

          <Aside>
            <ApplyPanel>
              <h2>{job.cta.title}</h2>
              <p>{job.cta.description}</p>
              <p className="deadline">
                Applications close on <strong>{job.deadline}</strong>.
              </p>
              <Button onClick={openModal} arrowColor="#fff">
                {job.cta.buttonText}
              </Button>
            </ApplyPanel>
          </Aside>
        </BodyGrid>
      </BodySection>

      {relatedJobs.length > 0 && (
        <RelatedSection>
          <RelatedInner>
            <Heading>
              Other <span className="highlightTxt">Openings</span>
            </Heading>

            <RelatedList>
              {relatedJobs.map((related) => (
                <li key={related.id}>
                  <RelatedRow href={`/career/${related.slug}`}>
                    <h3>{related.title}</h3>
                    <span className="meta">
                      {related.type} · {related.salary}{related.salaryPeriod} · Apply by {related.deadline}
                    </span>
                    <ArrowIcon color={COLORS.brandPink} />
                  </RelatedRow>
                </li>
              ))}
            </RelatedList>
          </RelatedInner>
        </RelatedSection>
      )}

      <MobileBar>
        <div>
          <strong>{job.title}</strong>
          <span>Apply by {job.deadline}</span>
        </div>
        <Button onClick={openModal} arrowColor="#fff">
          Apply
        </Button>
      </MobileBar>

      <CareerApplyModal isOpen={isModalOpen} onClose={closeModal} jobTitle={job.title} />
    </>
  );
};

export default CareerDetails;
