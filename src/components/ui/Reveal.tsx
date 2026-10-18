"use client";

import React from "react";
import { useGsapFadeUp } from "@/lib/gsap";

interface RevealProps {
    children: React.ReactNode;
    as?: keyof JSX.IntrinsicElements;
    className?: string;
    selector?: string;
}

export const Reveal = ({
    children,
    as = "div",
    className,
    selector = "[data-reveal]",
}: RevealProps) => {
    const Tag = as as any;
    const ref = useGsapFadeUp(selector);

    return (
        <Tag ref={ref} className={className}>
            {children}
        </Tag>
    );
};

export default Reveal;