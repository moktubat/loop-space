"use client";

import styled, { css } from "styled-components";

import { BREAKPOINTS, COLORS, FONT } from "@/styles/variables";
import { container as containerMixin } from "@/styles/mixins";
import { container as containerStyle } from "@/styles/mixins";

import FooterLogo from "@/assets/footerLogo.svg";
import Link from "next/link";
import { SocialIcons } from "@/components/ui/SocialIcon";
import { EmailIcon, PhoneIcon, LocationIcon } from "@/components/ui/Icons";

/* Shared Typography */

const textBase = css`
  font-family: ${FONT.urbanist};
  margin: 0;
`;

const TitleText = styled.h3`
  ${textBase};
  font-weight: 600;
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.white};
`;

const BodyText = styled.p`
  ${textBase};
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.subtle};
`;

const LinkText = styled(Link)`
  ${textBase};
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.subtle};
  text-decoration: none;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: ${COLORS.brandPink};
  }
`;

/* Layout Containers */

const FooterContainer = styled.footer`
  width: 100%;
  background: ${COLORS.bgDark};
  padding: 60px 16px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    padding: 50px 16px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 40px 16px;
  }
`;

const FooterContent = styled.div`
  ${containerStyle}
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 60px;
  margin-bottom: 40px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InfoSection = styled(Section)`
  gap: 8px;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${COLORS.subtle};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s ease;
    &:hover { color: ${COLORS.brandPink}; }
  }
  svg { flex-shrink: 0; }
`;

/* Logo */

const Logo = styled.div`
  width: 256px;
  height: 62.5px;
  display: flex;
  align-items: center;
  justify-content: center;

  img,
  svg {
    width: 100%;
    height: 100%;
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    width: 200px;
    height: 48px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    width: 160px;
    height: 38px;
  }
`;

/* List Group */

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

/* Divider */

const Divider = styled.hr`
  ${containerMixin}
  border: none;
  border-top: 1px solid ${COLORS.subtleBorder};
  width: 100%;
`;

/* Bottom Area */

const FooterBottom = styled.div`
  ${containerMixin}
  padding-top: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
`;

const SocialWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;

/* Component */

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <FooterContainer>
      <FooterContent>
        {/* Column 1 */}
        <Section>
          <Logo>
            <Link href="/">
              <FooterLogo />
            </Link>
          </Logo>

          <TitleText style={{ marginTop: "60px" }}>Documentation</TitleText>

          <List>
            <LinkText href="#company-deck">Company Deck</LinkText>
            <LinkText href="#terms">Terms of Services</LinkText>
          </List>
        </Section>

        {/* Column 2 */}
        <Section>
          <TitleText>Quick Links</TitleText>

          <List>
            <LinkText href="/">Home</LinkText>
            <LinkText href="/about">About Us</LinkText>
            <LinkText href="/services">Our Services</LinkText>
            <LinkText href="/works">Our Works</LinkText>
            <LinkText href="/gallery">Gallery</LinkText>
            <LinkText href="/contact">Contact Us</LinkText>
          </List>
        </Section>

        {/* Column 3 */}
        <InfoSection>
          <TitleText>Address:</TitleText>
          <InfoRow>
            <LocationIcon size={18} color={COLORS.subtle} />
            <span>440 Parker Rd. Allentown, New Mexico 31134</span>
          </InfoRow>

          <TitleText style={{ marginTop: "26px" }}>Email:</TitleText>
          <InfoRow>
            <EmailIcon size={20} color={COLORS.subtle} />
            <LinkText href="mailto:info@loopspace.xyz">info@loopspace.xyz</LinkText>
          </InfoRow>

          <TitleText style={{ marginTop: "26px" }}>Phone:</TitleText>
          <InfoRow>
            <PhoneIcon size={20} color={COLORS.subtle} />
            <LinkText href="tel:+8801621507890">+8801621507890</LinkText>
          </InfoRow>
        </InfoSection>
      </FooterContent>

      <Divider />

      <FooterBottom>
        <BodyText>© Loop Space Studio — {year}. All Rights Reserved</BodyText>

        <SocialWrapper>
          <SocialIcons variant="footer" />
        </SocialWrapper>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;