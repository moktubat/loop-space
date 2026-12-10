import type { StaticImageData } from "next/image";

import workImg1 from "@/assets/workImg1.webp";
import workImg2 from "@/assets/workImg2.webp";
import workImg3 from "@/assets/workImg3.webp";
import workImg4 from "@/assets/workImg4.webp";
import workImg5 from "@/assets/workImg5.webp";
import workImg6 from "@/assets/workImg6.webp";
import workImg7 from "@/assets/workImg7.webp";
import ourStory from "@/assets/ourStory.webp";
import trailImg1 from "@/assets/trailImg1.webp";
import aboutImg3 from "@/assets/aboutImg3.webp";
import timelineImg2 from "@/assets/timelineImg2.webp";

export interface WorkImage {
    src: StaticImageData;
    alt: string;
}

export interface WorkProject {
    id: number;
    /** URL segment for /works/[slug] */
    slug: string;
    month: string;
    year: string;
    title: string;
    description: string;
    size: string;
    image: StaticImageData;
    imageAlt: string;
    /** Additional images from the local asset library */
    gallery: WorkImage[];
    /**
     * Where the images come from. "project" = confirmed photographs of this
     * project. "illustrative" = representative images from the studio asset
     * library, chosen to match the brief — must be labelled as such in the UI.
     */
    imagery: "project" | "illustrative";
    /** Slugs from `services` this project was delivered under */
    services: string[];
}

export const worksProjects: WorkProject[] = [
    {
        id: 1,
        slug: "modern-luxe-apartment",
        month: "Nov",
        year: "2025",
        title: "Modern Luxe Apartment",
        description:
            "A sophisticated retreat featuring sleek furniture, ambient lighting, and a neutral palette with gold accents.",
        size: "2450 sqft",
        image: workImg7,
        imageAlt: "Neutral living room with soft seating and gold-toned accents",
        gallery: [
            { src: ourStory, alt: "Living area with a statement chandelier and neutral finishes" },
        ],
        services: ["residential-design"],
        imagery: "illustrative",
    },
    {
        id: 2,
        slug: "cozy-scandinavian-home",
        month: "Jul",
        year: "2025",
        title: "Cozy Scandinavian Home",
        description:
            "A warm, minimalistic space with natural wood elements, soft textures, and a calming pastel scheme.",
        size: "1770 sqft",
        image: workImg4,
        imageAlt: "Bright corner with timber window frames, shelving and indoor plants",
        gallery: [
            { src: workImg2, alt: "Pastel bedroom with soft textiles and natural light" },
            { src: aboutImg3, alt: "Wooden dining chairs around a round table" },
        ],
        services: ["residential-design"],
        imagery: "illustrative",
    },
    {
        id: 3,
        slug: "industrial-loft-office",
        month: "May",
        year: "2025",
        title: "Industrial Loft Office",
        description:
            "A stylish workspace blending exposed brick walls, metal fixtures, and open-concept design for creativity.",
        size: "6000 sqft",
        image: workImg3,
        imageAlt: "Open-plan office with exposed ceiling services and rows of workstations",
        gallery: [],
        services: ["commercial-design"],
        imagery: "illustrative",
    },
    {
        id: 4,
        slug: "opulent-living-penthouse",
        month: "Feb",
        year: "2025",
        title: "Opulent Living Penthouse",
        description: "A high-end penthouse featuring luxurious textures and panoramic views.",
        size: "2840 sqft",
        image: workImg1,
        imageAlt: "Double-height living room with timber screen and glass staircase",
        gallery: [
            { src: workImg5, alt: "Glass balustrade staircase across the upper level" },
            { src: trailImg1, alt: "Living and dining space framed by floor-to-ceiling windows" },
        ],
        services: ["residential-design"],
        imagery: "illustrative",
    },
    {
        id: 5,
        slug: "serene-haven-residence",
        month: "Jan",
        year: "2025",
        title: "Serene Haven Residence",
        description: "A modern minimalist home with warm earthy tones and seamless functionality.",
        size: "4290 sqft",
        image: workImg6,
        imageAlt: "Living room with a terracotta sofa and warm timber wall panel",
        gallery: [
            { src: timelineImg2, alt: "Minimal lounge with timber feature wall and light flooring" },
        ],
        services: ["residential-design"],
        imagery: "illustrative",
    },
];

export const getWorkBySlug = (slug: string) =>
    worksProjects.find((work) => work.slug === slug);

export const getWorksForService = (serviceSlug: string) =>
    worksProjects.filter((work) => work.services.includes(serviceSlug));
