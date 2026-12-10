"use client";

import styled from "styled-components";

import { BREAKPOINTS } from "@/styles/variables";
import { COLORS } from "@/styles/variables";
import { container } from "@/styles/mixins";

import { Heading } from "@/components/ui/Heading";
import ClientVoicesSlider from "@/components/ui/ClientVoicesSlider";
import { testimonials } from "@/data/testimonials";

/* Styled Components */

const TestimonialsSection = styled.section`
  background: ${COLORS.white};
  padding: 100px 16px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    padding: 60px 16px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 40px 16px;
  }
`;

const TestimonialsContainer = styled.div`
  ${container}
  display: flex;
  flex-direction: column;
  gap: 64px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    gap: 48px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    gap: 32px;
  }
`;

const IntroBlock = styled.div`
  display: flex;
  flex-direction: column;
`;

/* Component */

const Testimonials = () => (
  <TestimonialsSection>
    <TestimonialsContainer>
      <IntroBlock>
        <Heading>
          Client <span className="highlightTxt">Voices</span>
        </Heading>
      </IntroBlock>
      <ClientVoicesSlider items={testimonials} />
    </TestimonialsContainer>
  </TestimonialsSection>
);

export default Testimonials;
