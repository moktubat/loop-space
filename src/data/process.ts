import processImg1 from "@/assets/processImg1.webp";
import processImg2 from "@/assets/processImg2.webp";
import processImg3 from "@/assets/processImg3.webp";
import processImg4 from "@/assets/processImg4.webp";
import processImg5 from "@/assets/processImg5.webp";
import processImg6 from "@/assets/processImg6.webp";

export interface ProcessStep {
    id: number;
    number: string;
    title: string;
    description: string;
    image: string;
}

export const processSteps: ProcessStep[] = [
    {
        id: 1,
        number: "01",
        title: "Consultation & Planning",
        description:
            "We begin with an in-depth discussion to understand your needs, preferences, and budget, followed by initial design concepts.",
        image: processImg1.src,
    },
    {
        id: 2,
        number: "02",
        title: "Space Planning & Layout Design",
        description:
            "Our team creates efficient layouts, ensuring optimal functionality while maintaining aesthetics.",
        image: processImg2.src,
    },
    {
        id: 3,
        number: "03",
        title: "Mood Board & Material Selection",
        description:
            "We present a curated selection of colors, textures, furniture, and finishes to define the overall theme.",
        image: processImg3.src,
    },
    {
        id: 4,
        number: "04",
        title: "3D Visualization & Design Approval",
        description:
            "Using advanced rendering techniques, we create realistic 3D models to help you visualize the final look before execution.",
        image: processImg4.src,
    },
    {
        id: 5,
        number: "05",
        title: "Project Execution & Installation",
        description:
            "Our skilled team oversees construction, furniture placement, and décor styling to bring the design to life.",
        image: processImg5.src,
    },
    {
        id: 6,
        number: "06",
        title: "Final Review & Handover",
        description:
            "We conduct a final walkthrough, ensuring every detail aligns with your expectations before delivering the completed space.",
        image: processImg6.src,
    },
];

export const processLayout = [
    "image", "text",
    "image", "text",
    "text", "image",
    "text", "image",
    "image", "text",
    "image", "text",
];

export const processStepMap = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5];

export const processAnimationDirection = [
    "ltr", null,
    "ltr", null,
    null, "rtl",
    null, "rtl",
    "ltr", null,
    "ltr", null,
] as const;