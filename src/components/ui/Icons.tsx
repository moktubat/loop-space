import React from "react";

/* ── Arrow up-right (used in buttons) ── */
export const ArrowIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 14,
    color = "currentColor",
}) => (
    <svg width={size} height={size} viewBox="0 0 15 15" fill="none" aria-hidden="true">
        <path
            d="M1 13.5L13.5 1M13.5 1H1M13.5 1V13.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

/* ── Check mark (used in pricing / benefits) ── */
export const CheckIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 12,
    color = "#fff",
}) => (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
            d="M5.537 10.6348C5.50517 10.6348 5.47368 10.6282 5.44452 10.6155C5.41536 10.6027 5.38915 10.584 5.36755 10.5607L0.798615 5.61839C0.768157 5.58544 0.747966 5.54433 0.740512 5.50008C0.733057 5.45584 0.738664 5.41038 0.756645 5.36927C0.774626 5.32816 0.804202 5.29318 0.841752 5.26862C0.879303 5.24406 0.923199 5.23098 0.968069 5.23098H3.1673C3.20032 5.23098 3.23295 5.23807 3.263 5.25176C3.29305 5.26545 3.31981 5.28542 3.34148 5.31034L4.86844 7.06705C5.03346 6.71429 5.35292 6.12694 5.9135 5.41123C6.74224 4.35315 8.28373 2.79705 10.9211 1.39231C10.972 1.36517 11.0313 1.35812 11.0872 1.37257C11.1432 1.38702 11.1916 1.4219 11.2231 1.47034C11.2545 1.51878 11.2667 1.57725 11.2571 1.63421C11.2475 1.69116 11.217 1.74246 11.1714 1.77798C11.1614 1.78585 10.1445 2.58661 8.97424 4.05336C7.89719 5.40313 6.46545 7.61021 5.76094 10.4595C5.74856 10.5096 5.71978 10.554 5.67918 10.5858C5.63858 10.6176 5.5885 10.6349 5.53693 10.6349L5.537 10.6348Z"
            fill={color}
        />
    </svg>
);

/* ── Arrow down-right (used in benefits) ── */
export const ArrowDownRight: React.FC<{ size?: number }> = ({ size = 28 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M5 5l14 14M19 8v11H8"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

/* ── Star (used in testimonials) ── */
export const Stars: React.FC<{ rating: number; color?: string }> = ({
    rating,
    color = "#ea2b7b",
}) => (
    <span
        className="stars"
        role="img"
        aria-label={`${rating} out of 5 stars`}
        style={{ color, letterSpacing: "4px", fontSize: "18px" }}
    >
        {"★".repeat(Math.max(0, Math.min(5, rating)))}
    </span>
);

/* ── Social icons ── */
export const FacebookIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
);

export const TwitterIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

export const LinkedInIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

export const InstagramIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.679-.824-.896-1.38-.165-.42-.359-1.065-.413-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.052-1.17.248-1.805.413-2.227.217-.562.477-.96.896-1.381.421-.421.819-.681 1.381-.896.422-.164 1.051-.36 2.221-.413 1.275-.057 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
    </svg>
);

/* ── Email icon (Contact, Footer) ── */
export const EmailIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 24,
    color = "#1D1F2C",
}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M21 9.09998V18C21 19.7 19.7 21 18 21H6C4.3 21 3 19.7 3 18V9.09998" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 9.09998L9.7 15L12 17L14.3 15L21 9.09998" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 9.1L6 6.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 6.5L21 9.1" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.70039 15L3.90039 20.2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20.0998 20.2L14.2998 15" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 11.8V6.5V5C18 3.9 17.1 3 16 3H8C6.9 3 6 3.9 6 5V6.5V11.8" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 9C12.9 10.3333 11.1 10.3333 10 9" stroke={color} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/* ── Phone icon (Contact, Footer) ── */
export const PhoneIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 24,
    color = "#1D1F2C",
}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7.3276 3.01517C8.13096 2.91542 9.03474 3.3144 9.43642 4.01262L9.93852 4.91032C10.4406 5.80802 10.1394 6.80547 9.43642 7.40394L8.8339 7.80292C8.03054 8.50113 7.72928 9.59832 8.3318 10.496C9.03474 11.4935 9.73768 12.4909 10.6415 13.3886C11.5452 14.2863 12.5494 15.0843 13.5536 15.6828C14.4574 16.2812 15.562 15.982 16.1646 15.184L16.5662 14.6853C17.1688 13.8873 18.2734 13.6879 19.0767 14.1866L19.9805 14.6853C20.6835 15.0843 21.0851 15.8822 20.9847 16.7799L20.6835 18.3759L20.4826 19.3733C20.2818 20.3708 19.2776 21.1687 18.2734 20.9692C16.3654 20.7697 14.5578 20.1713 12.8507 19.3733C11.0431 18.5754 9.43642 17.3784 7.93012 15.982C6.42382 14.5856 5.3192 12.8899 4.51584 11.0945C3.8129 9.39883 3.21038 7.50368 3.00954 5.60853C2.90912 4.61108 3.61206 3.61364 4.61626 3.41415L7.3276 3.01517Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/* ── Location pin icon (Contact, Footer) ── */
export const LocationIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 24,
    color = "#1D1F2C",
}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={(size * 22) / 18} viewBox="0 0 18 22" fill="none" aria-hidden="true">
        <path d="M11.25 7.75C11.25 9.13071 10.1307 10.25 8.75 10.25C7.36929 10.25 6.25 9.13071 6.25 7.75C6.25 6.36929 7.36929 5.25 8.75 5.25C10.1307 5.25 11.25 6.36929 11.25 7.75Z" stroke={color} strokeWidth="1.5" />
        <path d="M14.75 15.75L16.75 20.75H0.75L2.75 15.75" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M15.75 7.95C15.75 13.55 8.75 16.75 8.75 16.75C8.75 16.75 1.75 13.55 1.75 7.95C1.75 3.97355 4.88401 0.75 8.75 0.75C12.616 0.75 15.75 3.97355 15.75 7.95Z" stroke={color} strokeWidth="1.5" />
    </svg>
);

/* ── Chevron left/right (Testimonials arrows) ── */
export const ChevronLeft: React.FC<{ size?: number; color?: string }> = ({
    size = 44,
    color = "#ea2b7b",
}) => (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect className="bg" x="1" y="1" width="42" height="42" fill="none" />
        <rect className="border" x="1" y="1" width="42" height="42" fill="none" stroke={color} strokeWidth="2" />
        <path className="arrow" d="M25 29.5L17.5 22L25 14.5V29.5Z" fill={color} />
    </svg>
);

export const ChevronRight: React.FC<{ size?: number; color?: string }> = ({
    size = 44,
    color = "#ea2b7b",
}) => (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect className="bg" x="1" y="1" width="42" height="42" fill="none" />
        <rect className="border" x="1" y="1" width="42" height="42" fill="none" stroke={color} strokeWidth="2" />
        <path className="arrow" d="M19 29.5L26.5 22L19 14.5V29.5Z" fill={color} />
    </svg>
);

/* ── Size/square icon (Works) ── */
export const SizeIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 19,
    color = "#ea2b7b",
}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 19 19" fill="none" aria-hidden="true">
        <path d="M12.4167 5.75009H13.1667V5.00009H12.4167V5.75009ZM9.50004 5.75009V6.50009H12.4167V5.75009V5.00009H9.50004V5.75009ZM12.4167 5.75009H11.6667V8.66667H12.4167H13.1667V5.75009H12.4167ZM12.4167 5.75009L11.8864 5.21976L7.30305 9.803L7.83337 10.3333L8.3637 10.8637L12.947 6.28043L12.4167 5.75009Z" fill={color} />
        <path d="M0.75 17.4165H0C0 17.8307 0.335786 18.1665 0.75 18.1665L0.75 17.4165ZM8.25 17.4165V18.1665H9V17.4165H8.25ZM8.25 9.9165H9V9.1665H8.25V9.9165ZM0.75 9.9165V9.1665H0V9.9165H0.75ZM0.75 9.9165V10.6665H8.25V9.9165V9.1665H0.75V9.9165ZM8.25 9.9165H7.5V17.4165H8.25H9V9.9165H8.25ZM8.25 17.4165V16.6665H0.75V17.4165V18.1665H8.25V17.4165ZM0.75 17.4165H1.5V9.9165H0.75H0V17.4165H0.75Z" fill={color} />
        <path d="M0.75 5.75V7.41667M11.5833 0.75H6.58333M17.4167 11.5833L17.4167 6.58333M10.75 17.4167H12.4167M0.75 4.08333V0.75L4.08333 0.750055M14.0833 0.750055H17.4167L17.4167 4.08333M17.4167 14.0833V17.4167H14.0833" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
);

/* ── Plus corner icon (Process) ── */
export const PlusIcon: React.FC<{ size?: number; color?: string }> = ({
    size = 24,
    color = "#FFF",
}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1" aria-hidden="true">
        <path d="M12 6v12m6-6H6" strokeLinecap="round" />
    </svg>
);

/* ── Process step icons (used by ServiceDetails) ── */
const strokeProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
};

export const ChatIcon = () => (
    <svg {...strokeProps}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
);
export const PenIcon = () => (
    <svg {...strokeProps}>
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
    </svg>
);
export const ToolIcon = () => (
    <svg {...strokeProps}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
);
export const GlobeIcon = () => (
    <svg {...strokeProps}>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
);
export const RocketIcon = () => (
    <svg {...strokeProps}>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
);
export const CheckCircleIcon = () => (
    <svg {...strokeProps}>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <path d="M22 4L12 14.01l-3-3" />
    </svg>
);

export const PROCESS_ICONS = [ChatIcon, PenIcon, ToolIcon, GlobeIcon, RocketIcon, CheckCircleIcon];

export const SOCIAL_ICONS = [
    { name: "Facebook", url: "#facebook", Icon: FacebookIcon },
    { name: "Twitter", url: "#twitter", Icon: TwitterIcon },
    { name: "LinkedIn", url: "#linkedin", Icon: LinkedInIcon },
    { name: "Instagram", url: "#instagram", Icon: InstagramIcon },
];