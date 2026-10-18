"use client";

import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import Image from "next/image";
import { Heading } from "@/components/ui/Heading";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { COLORS, FONT, BREAKPOINTS } from "@/styles/variables";
import { SocialIcons } from "@/components/ui/SocialIcon";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import member1 from "@/assets/member1.webp";
import member2 from "@/assets/member2.webp";
import member3 from "@/assets/member3.webp";
import member4 from "@/assets/member4.webp";

gsap.registerPlugin(ScrollTrigger);

/* Styled Components */

const MembersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const MemberCard = styled.div`
  display: flex;
  gap: 24px;
  border-radius: 12px;
  align-items: flex-start;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const MemberImageWrapper = styled.div`
  width: 338px;
  height: 420px;
  position: relative;
  flex-shrink: 0;
  overflow: hidden;

  @media (max-width: ${BREAKPOINTS.md}px) {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
  }
`;

const InfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-self: center;
  gap: 12px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    align-self: flex-start;
    padding: 0 8px;
  }
`;

const MemberDesignation = styled.p`
  font-family: ${FONT.urbanist};
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
  color: ${COLORS.textMuted};
  margin: 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 16px;
  }
`;

const MemberName = styled.h4`
  font-family: ${FONT.helvetica};
  font-size: 48px;
  font-weight: 400;
  line-height: 120%;
  color: ${COLORS.textPrimary};
  margin: 0 0 24px 0;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    font-size: 28px;
    margin-bottom: 16px;
  }
`;

const SocialRow = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    gap: 8px;
  }
`;

/* Members */

const members = [
    { name: "Sarah Johnson", designation: "Founder & Lead Designer", image: member1 },
    { name: "Michael Smith", designation: "Co-Founder & Architect", image: member2 },
    { name: "Emily Davis", designation: "Senior Designer", image: member3 },
    { name: "John Williams", designation: "Project Manager", image: member4 },
];

/* Team Component */

const Team = () => {
    const sectionRef = useRef<HTMLElement | null>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useLayoutEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            const intro = sectionRef.current?.querySelector(".intro-animate");
            if (intro) {
                gsap.fromTo(
                    intro,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.8, ease: "power3.out", immediateRender: false,
                        scrollTrigger: { trigger: intro, start: "top 85%" },
                    }
                );
            }

            cardsRef.current.forEach((card, i) => {
                if (!card) return;
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1, y: 0, duration: 1, delay: i * 0.15, ease: "power3.out", immediateRender: false,
                        scrollTrigger: { trigger: card, start: "top 85%" },
                    }
                );
            });
        }, sectionRef);

        ScrollTrigger.refresh();
        return () => ctx.revert();
    }, []);

    return (
        <Block $tone="light" ref={sectionRef}>
            <Inner>
                <Intro>
                    <Heading className="intro-animate">
                        Our <span className="highlightTxt">Team</span>
                    </Heading>
                </Intro>

                <MembersGrid>
                    {members.map((member, index) => (
                        <MemberCard
                            key={index}
                            ref={(el) => { if (el) cardsRef.current[index] = el; }}
                        >
                            <MemberImageWrapper>
                                <Image src={member.image} alt={member.name} fill style={{ objectFit: "cover" }} />
                            </MemberImageWrapper>

                            <InfoWrapper>
                                <MemberDesignation>{member.designation}</MemberDesignation>
                                <MemberName>{member.name}</MemberName>
                                <SocialRow>
                                    <SocialIcons variant="team" />
                                </SocialRow>
                            </InfoWrapper>
                        </MemberCard>
                    ))}
                </MembersGrid>
            </Inner>
        </Block>
    );
};

export default Team;