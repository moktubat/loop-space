export const COLORS = {
    brandPink: "#ea2b7b",
    brandPinkHover: "#d41f6a",
    textPrimary: "#1D1F2C",
    textMuted: "#595b68",
    bgDark: "#0c0d12",
    white: "#ffffff",
    subtle: "#e4e6e9",
    lightGray: "#F0F0F0",
    subtleBorder: "rgba(255, 255, 255, 0.2)",

    accent: "#5A378F",
    btnBorderLight: "#F8BDD6",
    surfaceLight: "#F9FAFB",
    surfaceDark2: "#15161f",
    surfaceDark3: "#1a1b26",

    borderInput: "#9da7b8",
    divider: "#bac4d2",
    textInput: "#101828",
    headingDark: "#1a1a1a",
    error: "#d73615",
    success: "#12a07a",
    mutedText2: "#393953",
};

export const FONT = {
    helvetica: 'var(--font-family-helvetica)',
    urbanist: 'var(--font-urbanist), "Urbanist", sans-serif',
};

export const SIZING = {
    maxWidth: "1320px",
};

export const RADIUS = {
    default: "4px",
    card: "8px",
    pill: "50px",
};

export const Z = {
    top: 1000,
    overlay: 998,
    nav: 999,
};

export const BREAKPOINTS = {
    sm: 480,
    md: 1024,
    lg: 1320,
};

export const SHADOW = {
    card: "0 14px 28px rgba(29, 31, 44, 0.08)",
    cardLg: "0 16px 30px rgba(29, 31, 44, 0.15)",
};

/** Shared easing curves — keep hover/transition feel consistent site-wide. */
export const EASE = {
    out: "cubic-bezier(0.22, 1, 0.36, 1)",
    standard: "cubic-bezier(0.4, 0, 0.2, 1)",
};

export const TRANSITION = {
    card: `transform 0.35s ${EASE.out}, box-shadow 0.35s ${EASE.out}, border-color 0.35s ${EASE.out}`,
    button: `transform 0.3s ${EASE.out}, background 0.3s ${EASE.out}, color 0.3s ${EASE.out}, border-color 0.3s ${EASE.out}`,
};

/** Full-bleed content width for image/banner sections that may exceed the reading container. */
export const WIDE = {
    maxWidth: "1680px",
};