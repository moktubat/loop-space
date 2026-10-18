"use client";

import { Heading } from "@/components/ui/Heading";
import { CheckIcon, ArrowIcon } from "@/components/ui/Icons";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import styled from "styled-components";

/* GRID + CARD */

const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    grid-template-columns: 1fr;
  }
`;

const PricingCardWrapper = styled.div`
  background: ${COLORS.surfaceLight};
  padding: 16px;
`;

const PricingInner = styled.div`
  background: rgba(90, 55, 143, 0.04);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const PackageTitle = styled.h3`
  color: #222;
  font-family: ${FONT.urbanist};
  font-size: 30px;
  font-weight: 500;
  line-height: 36px;
  margin: 0;
`;

const PackageDescription = styled.p`
  color: #4a4c56;
  font-family: ${FONT.urbanist};
  font-size: 24px;
  font-weight: 400;
  line-height: 32px;
  margin: 0;
`;

const PackagePrice = styled.p`
  color: #222;
  font-family: ${FONT.helvetica};
  font-size: 48px;
  font-weight: 500;
  line-height: 120%;
  margin-bottom: 20px;
`;

const ActionButton = styled.button`
  &.btn-pink--outline {
    gap: 100px;
    font-size: 18px;
    align-self: flex-start;
    padding: 12px 16px;
  }
`;

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
`;

const FeatureItemWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const FeatureIcon = styled.div`
  background: ${COLORS.brandPink};
  padding: 4px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;

  svg { width: 12px; height: 12px; }
`;

const FeatureText = styled.p`
  color: ${COLORS.textMuted};
  font-family: ${FONT.urbanist};
  font-size: 20px;
  font-weight: 400;
  line-height: 28px;
  margin: 0;
`;

/* REUSABLE SUB-COMPONENTS */

const FeatureItem = ({ text }: { text: string }) => (
    <FeatureItemWrapper>
        <FeatureIcon>
            <CheckIcon size={12} color="#fff" />
        </FeatureIcon>
        <FeatureText>{text}</FeatureText>
    </FeatureItemWrapper>
);

const PricingCard = ({
    title,
    description,
    price,
    features,
}: {
    title: string;
    description: string;
    price: string;
    features: string[];
}) => (
    <PricingCardWrapper>
        <PricingInner>
            <div>
                <PackageTitle>{title}</PackageTitle>
                <PackageDescription>{description}</PackageDescription>
            </div>

            <PackagePrice>{price}</PackagePrice>

            <ActionButton className="btn-pink btn-pink--outline">
                Get Started
                <ArrowIcon size={11} color={COLORS.brandPink} />
            </ActionButton>
        </PricingInner>
        <FeatureList>
            {features.map((feature, i) => (
                <FeatureItem key={i} text={feature} />
            ))}
        </FeatureList>
    </PricingCardWrapper>
);

/* MAIN COMPONENT */

const Pricing = () => {
    return (
        <Block $tone="dark">
            <Inner>
                <Intro>
                    <Heading color={COLORS.white}>
                        Pricing <span className="highlightTxt">Plan</span>
                    </Heading>
                </Intro>

                <PricingGrid>
                    <PricingCard
                        title="Essential Package"
                        description="Perfect for small spaces and minimal transformations"
                        price="$500 - $700"
                        features={[
                            "Consultation & space assessment",
                            "Basic 2D layout & design plan",
                        ]}
                    />
                    <PricingCard
                        title="Standard Package"
                        description="Ideal for medium spaces needing moderate updates."
                        price="$800 - $1200"
                        features={[
                            "Detailed space planning",
                            "3D layout visualization",
                        ]}
                    />
                    <PricingCard
                        title="Premium Package"
                        description="Ideal for large spaces or full redesign projects."
                        price="$1500 - $2500"
                        features={[
                            "Advanced 3D renderings",
                            "Custom material & color selection",
                        ]}
                    />
                    <PricingCard
                        title="Luxury Package"
                        description="For bespoke interiors and complete transformations."
                        price="$3000 - $5000"
                        features={[
                            "Personalized concept design",
                            "On-site design supervision",
                        ]}
                    />
                </PricingGrid>
            </Inner>
        </Block>
    );
};

export default Pricing;