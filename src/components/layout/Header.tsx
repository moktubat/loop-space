"use client";

import { useState, useEffect, useCallback } from "react";
import styled from "styled-components";
import Link from "next/link";
import { usePathname } from "next/navigation";

import HeaderLogo from "@/assets/headerLogo.svg";
import { BREAKPOINTS, FONT, Z, COLORS, EASE } from "@/styles/variables";
import { container } from "@/styles/mixins";

const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/works", label: "Our Works" },
  { href: "/gallery", label: "Gallery" },
  { href: "/career", label: "Career" },
  { href: "/blog", label: "Blog" },
];

/* Styled Components */

const HeaderContainer = styled.header`
  width: 100%;
  padding: 20px 16px;

  @media (max-width: ${BREAKPOINTS.sm}px) {
    padding: 16px;
  }
`;

const Nav = styled.nav`
  ${container}
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  position: relative;
  z-index: ${Z.top};
`;

const Logo = styled(Link)`
  flex-shrink: 0;
  width: clamp(200px, 18vw, 256px);
  display: flex;
  align-items: center;

  svg {
    width: 100%;
    height: auto;
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    width: 200px;
  }
  @media (max-width: ${BREAKPOINTS.sm}px) {
    width: 156px;
  }
`;

const NavLinks = styled.div<{ $open: boolean }>`
  display: flex;
  align-items: center;
  gap: clamp(1.25rem, 2.2vw, 2.5rem);

  @media (max-width: ${BREAKPOINTS.md}px) {
    position: fixed;
    top: 0;
    right: 0;
    height: 100dvh;
    width: min(320px, 84vw);
    padding: 96px 32px 40px;
    background: ${COLORS.white};
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 8px;
    box-shadow: -8px 0 32px rgba(12, 13, 18, 0.12);
    z-index: ${Z.nav};
    overflow-y: auto;
    transform: translateX(${({ $open }) => ($open ? "0" : "100%")});
    visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
    transition:
      transform 0.5s ${EASE.out},
      visibility 0s linear ${({ $open }) => ($open ? "0s" : "0.5s")};
  }
`;

const NavLink = styled(Link)<{ $active: boolean }>`
  position: relative;
  font-family: ${FONT.urbanist};
  font-size: clamp(17px, 1.4vw, 20px);
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  line-height: 28px;
  white-space: nowrap;
  color: ${({ $active }) => ($active ? COLORS.textPrimary : COLORS.textMuted)};
  text-decoration: none;
  transition: color 0.3s ${EASE.out};

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -4px;
    height: 2px;
    background: ${COLORS.brandPink};
    transform: scaleX(${({ $active }) => ($active ? 1 : 0)});
    transform-origin: left;
    transition: transform 0.35s ${EASE.out};
  }

  @media (hover: hover) {
    &:hover {
      color: ${COLORS.brandPink};
    }
    &:hover::after {
      transform: scaleX(1);
    }
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    width: 100%;
    padding: 12px 0;
    font-size: 24px;
    line-height: 32px;
    border-bottom: 1px solid ${COLORS.subtle};

    &::after {
      bottom: -1px;
    }
  }
`;

const ContactButton = styled(Link)`
  flex-shrink: 0;
  background: ${COLORS.brandPink};
  border-radius: 6px;
  padding: 8px 16px;
  border: 2px solid ${COLORS.btnBorderLight};
  border-bottom-width: 4px;
  color: ${COLORS.white};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  white-space: nowrap;
  text-decoration: none;
  transition: transform 0.3s ${EASE.out}, background 0.3s ${EASE.out};

  @media (hover: hover) {
    &:hover {
      background: ${COLORS.brandPinkHover};
      transform: translateY(-2px);
    }
  }

  @media (max-width: ${BREAKPOINTS.md}px) {
    margin-top: 24px;
    width: 100%;
    padding: 12px 16px;
    text-align: center;
  }
`;

const MenuButton = styled.button`
  display: none;
  width: 44px;
  height: 44px;
  margin-right: -7px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  z-index: ${Z.top};
  place-items: center;

  @media (max-width: ${BREAKPOINTS.md}px) {
    display: grid;
  }
`;

const MenuIcon = styled.span<{ $isOpen: boolean }>`
  display: block;
  width: 28px;
  height: 2px;
  background: ${({ $isOpen }) => ($isOpen ? "transparent" : COLORS.textPrimary)};
  position: relative;
  transition: background 0.2s ease;

  &::before,
  &::after {
    content: "";
    width: 28px;
    height: 2px;
    background: ${COLORS.textPrimary};
    position: absolute;
    left: 0;
    transition: transform 0.35s ${EASE.out}, top 0.35s ${EASE.out};
  }

  &::before {
    top: ${({ $isOpen }) => ($isOpen ? "0" : "-8px")};
    transform: rotate(${({ $isOpen }) => ($isOpen ? "45deg" : "0")});
  }
  &::after {
    top: ${({ $isOpen }) => ($isOpen ? "0" : "8px")};
    transform: rotate(${({ $isOpen }) => ($isOpen ? "-45deg" : "0")});
  }
`;

const Overlay = styled.div<{ $visible: boolean }>`
  display: none;

  @media (max-width: ${BREAKPOINTS.md}px) {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(12, 13, 18, 0.5);
    opacity: ${(p) => (p.$visible ? 1 : 0)};
    pointer-events: ${(p) => (p.$visible ? "auto" : "none")};
    transition: opacity 0.35s ${EASE.out};
    z-index: ${Z.overlay};
  }
`;

/* Component */

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = useCallback(() => setIsOpen(false), []);
  const toggleMenu = () => setIsOpen((p) => !p);

  /* Escape to close, lock page scroll while open, reset when resized to desktop */
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    const onResize = () => window.innerWidth > BREAKPOINTS.md && setIsOpen(false);
    const prevOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <HeaderContainer>
      <Nav aria-label="Main">
        <Logo href="/" aria-label="Loop Space — home">
          <HeaderLogo />
        </Logo>

        <NavLinks id="site-menu" $open={isOpen}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              $active={isActive(item.href)}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </NavLink>
          ))}
          <ContactButton href="/contact" onClick={closeMenu}>
            Contact Us
          </ContactButton>
        </NavLinks>

        <MenuButton
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="site-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          <MenuIcon $isOpen={isOpen} aria-hidden="true" />
        </MenuButton>
      </Nav>

      <Overlay $visible={isOpen} onClick={closeMenu} aria-hidden="true" />
    </HeaderContainer>
  );
};

export default Navbar;
