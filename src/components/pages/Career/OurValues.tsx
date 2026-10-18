'use client';

import { Heading } from "@/components/ui/Heading";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { Lead } from "@/components/ui/Lead";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import styled from "styled-components";
import { companyValues as values } from "@/data/values";

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: ${BREAKPOINTS.md}px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: ${BREAKPOINTS.sm}px) { grid-template-columns: 1fr; }
`;

const ValueCard = styled.div`
  background: ${COLORS.white};
  padding: 24px;
  display: flex;
  flex-direction: column;
`;

const IconWrapper = styled.div`
  width: fit-content;
  padding: 16px;
  background: ${COLORS.brandPink};
  border: 1px solid ${COLORS.btnBorderLight};
  border-radius: 4px;
`;

const Title = styled.h3`
  margin: 24px 0 0;
  color: ${COLORS.textPrimary};
  font-family: ${FONT.helvetica};
  font-size: 30px;
  font-weight: 400;
  line-height: 120%;
  letter-spacing: -0.6px;
  text-transform: uppercase;
`;

const Divider = styled.hr`
  margin: 16px 0;
  border: none;
  border-top: 1px solid ${COLORS.subtle};
`;

const Text = styled.p`
  margin: 0;
  color: ${COLORS.mutedText2};
  font-family: ${FONT.urbanist};
  font-size: 20px;
  font-weight: 400;
  line-height: 28px;
`;

const OurValues = () => {
  return (
    <Block $tone="dark">
      <Inner>
        <Intro>
          <Heading color={COLORS.white}>
            OUR <span className="highlightTxt">Values</span>
          </Heading>
          <Lead $light>
            At Loop Space Studio, we are driven by creativity, integrity, and
            sustainability. We believe in delivering thoughtful designs that
            prioritize both functionality and aesthetics, while fostering a
            collaborative and innovative environment.
          </Lead>
        </Intro>

        <ValuesGrid>
          {values.map((item, idx) => (
            <ValueCard key={idx}>
              <IconWrapper>
                <item.Icon />
              </IconWrapper>
              <Title>{item.title}</Title>
              <Divider />
              <Text>{item.description}</Text>
            </ValueCard>
          ))}
        </ValuesGrid>
      </Inner>
    </Block>
  );
};

export default OurValues;