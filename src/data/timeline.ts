import timelineImg1 from "@/assets/timelineImg1.webp";
import careerImg1 from "@/assets/careerImg1.webp";
import aboutImg1 from "@/assets/aboutImg1.webp";
import timelineImg2 from "@/assets/timelineImg2.webp";
import blogImage1 from "@/assets/blogImage1.webp";
import aboutImg2 from "@/assets/aboutImg2.webp";
import timelineImg3 from "@/assets/timelineImg3.webp";
import blogImage2 from "@/assets/blogImage2.webp";
import timelineImg4 from "@/assets/timelineImg4.webp";

export type ImageConfig = {
    src: string;
    type: 'portrait' | 'square' | 'logo';
    alt: string;
    width: string;
    aspectRatio: string;
    position: { top?: string; bottom?: string; left?: string; right?: string; transform?: string };
    parallax: number;
};

export type TimelineEntry = {
    id: string;
    year: string;
    images: ImageConfig[];
    title: string;
    desc: string;
    contentPosition: { top?: string; bottom?: string; left?: string; right?: string; transform?: string };
};

export const TIMELINE_ENTRIES: TimelineEntry[] = [
    {
        id: 'entry-2025',
        year: '2025',
        title: 'The Founding <br /> Journey of Loop Space',
        desc: 'Loop Space was established with a clear vision to create functional, stylish, and timeless interiors that elevate everyday living experiences and bring unique design concepts to life.',
        contentPosition: { bottom: '25%', right: '80px' },
        images: [
            {
                position: { top: '0', left: '0' },
                width: '35vw',
                aspectRatio: '16/9',
                src: timelineImg1.src,
                type: 'portrait',
                alt: "Calm bedroom with layered textiles and a statement artwork",
                parallax: 35,
            },
            {
                position: { bottom: '0', left: '10%' },
                width: '215.625px',
                aspectRatio: '1/1',
                src: careerImg1.src,
                type: 'square',
                alt: "Dining area beneath a sculptural brass pendant",
                parallax: 25,
            },
            {
                position: { top: '0', right: '0' },
                width: '215.625px',
                aspectRatio: '3/4',
                src: aboutImg1.src,
                type: 'logo',
                alt: "Blush accent chair beside a brass floor lamp",
                parallax: 10,
            }
        ],
    },
    {
        id: 'entry-2024',
        year: '2024',
        title: 'Expanding <br /> Our Design Vision',
        desc: 'In 2024, we continued to push the boundaries of interior design, introducing innovative solutions and expanding our portfolio with bold new projects.',
        contentPosition: { bottom: '20%', left: '20%', transform: 'translateX(-50%)' },
        images: [
            {
                position: { top: '50%', right: '0%' },
                width: '35vw',
                aspectRatio: '16/9',
                src: timelineImg2.src,
                type: 'portrait',
                alt: "Open living room with a timber feature wall",
                parallax: 35,
            },
            {
                position: { top: '0', right: '0' },
                width: '215.625px',
                aspectRatio: '1/1',
                src: blogImage1.src,
                type: 'square',
                alt: "Lounge with organic forms and natural materials",
                parallax: 25,
            },
            {
                position: { top: '15%', left: '0' },
                width: '215.625px',
                aspectRatio: '3/4',
                src: aboutImg2.src,
                type: 'logo',
                alt: "Panelled wall with a globe pendant light",
                parallax: 10,
            }
        ]
    },
    {
        id: 'entry-2023',
        year: '2023',
        title: 'Building <br /> Strong Foundations',
        desc: 'Our journey began with a commitment to excellence and a passion for transforming spaces into experiences that resonate with our clients.',
        contentPosition: { bottom: '25%', right: '80px' },
        images: [
            {
                position: { top: '0', left: '0' },
                width: '35vw',
                aspectRatio: '16/9',
                src: timelineImg3.src,
                type: 'portrait',
                alt: "Living room with marble detailing and bold art",
                parallax: 35,
            },
            {
                position: { bottom: '0', left: '10%' },
                width: '215.625px',
                aspectRatio: '1/1',
                src: blogImage2.src,
                type: 'square',
                alt: "Sitting area with a curved coral armchair",
                parallax: 25,
            },
            {
                position: { top: '0', right: '0' },
                width: '215.625px',
                aspectRatio: '3/4',
                src: timelineImg4.src,
                type: 'logo',
                alt: "Formal lounge with geometric rug and panelled walls",
                parallax: 10,
            }
        ]
    }
]

export const getYears = TIMELINE_ENTRIES.map(entry => entry.year);