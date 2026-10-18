import reviewer1 from "@/assets/reviewer1.webp";
import reviewer2 from "@/assets/reviewer2.webp";
import companyLogo1 from "@/assets/companyLogo1.png";
import companyLogo2 from "@/assets/companyLogo2.png";

export interface TestimonialEntry {
    title: string;
    review: string;
    reviewer: string;
    designation: string;
    image: typeof reviewer1;
    companyLogo: typeof companyLogo1;
}

export const testimonials: TestimonialEntry[] = [
    {
        title: "Exceeded Our Expectations!",
        review:
            "From the first consultation to the final reveal, the entire process was smooth and enjoyable. The designers were professional, creative, and highly responsive. They transformed our outdated space into a modern, elegant sanctuary that truly reflects our personality.",
        reviewer: "Cameron Williamson",
        designation: "Project Manager of GEM Corp",
        image: reviewer1,
        companyLogo: companyLogo1,
    },
    {
        title: "A Dream Come True!",
        review:
            "Absolutely thrilled with the transformation! The team took the time to understand our vision and brought it to life in a way we never imagined. Every detail, from the furniture selection to the lighting, was thoughtfully curated.",
        reviewer: "Jenny Wilson",
        designation: "CEO & Founder of SHIPIT",
        image: reviewer2,
        companyLogo: companyLogo2,
    },
];