"use client";

import { Heading } from "@/components/ui/Heading";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { container } from "@/styles/mixins";
import { bodyText } from "@/styles/typography";
import { COLORS } from "@/styles/variables";
import Image from "next/image";
import styled from "styled-components";
import joinUsImg from "@/assets/joinUsImg.webp";

const StoryImage = styled.div`
  width: 100%;
  height: 700px;
  position: relative;
`;

const DescriptionText = styled.p`
  ${bodyText};
  max-width: 900px;
  color: ${COLORS.textMuted};
  margin: 0;
`;

const JoinUs = () => {
    return (
        <Block $tone="light">
            <Inner>
                <Intro>
                    <Heading className="intro-animate">
                        Why <span className="highlightTxt">Join Us</span>
                    </Heading>

                    <DescriptionText className="intro-animate">
                        At Loop Space Studio, we believe in fostering creativity,
                        collaboration, and growth. As part of our team, you&apos;ll have the
                        opportunity to work on exciting projects, innovate alongside
                        passionate professionals, and make a real impact on the spaces we
                        design.
                    </DescriptionText>
                </Intro>

                <StoryImage>
                    <Image
                        src={joinUsImg}
                        alt="Our Story Image"
                        fill
                        style={{ objectFit: "cover" }}
                    />
                </StoryImage>
            </Inner>
        </Block>
    );
};

export default JoinUs;