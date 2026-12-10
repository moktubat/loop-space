import { Heading } from "./Heading";

/* ── Props ── */
interface SectionTitleProps {
    /** Main text before the highlighted word */
    children: React.ReactNode;
    /** Word to wrap in .highlightTxt (optional) */
    highlight?: string;
    color?: string;
    className?: string;
}

/* ── Component ── */
const SectionTitle = ({
    children,
    highlight,
    color,
    className,
}: SectionTitleProps) => (
    <Heading color={color} className={className}>
        {children}
        {highlight && <> <span className="highlightTxt">{highlight}</span></>}
    </Heading>
);

export default SectionTitle;