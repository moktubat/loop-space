export interface WorkProject {
    id: number;
    month: string;
    year: string;
    title: string;
    description: string;
    size: string;
    image: string;
}

export const worksProjects: WorkProject[] = [
    {
        id: 1,
        month: "Nov",
        year: "2025",
        title: "Modern Luxe Apartment",
        description:
            "A sophisticated retreat featuring sleek furniture, ambient lighting, and a neutral palette with gold accents.",
        size: "2450 sqft",
        image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&h=300&fit=crop",
    },
    {
        id: 2,
        month: "Jul",
        year: "2025",
        title: "Cozy <br /> Scandinavian Home",
        description:
            "A warm, minimalistic space with natural wood elements, soft textures, and a calming pastel scheme.",
        size: "1770 sqft",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    },
    {
        id: 3,
        month: "May",
        year: "2025",
        title: "Industrial Loft Office",
        description:
            "A stylish workspace blending exposed brick walls, metal fixtures, and open-concept design for creativity.",
        size: "6000 sqft",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
    },
    {
        id: 4,
        month: "Feb",
        year: "2025",
        title: "Opulent Living Penthouse",
        description: "A high-end penthouse featuring luxurious textures and panoramic views.",
        size: "2840 sqft",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=300&fit=crop",
    },
    {
        id: 5,
        month: "Jan",
        year: "2025",
        title: "Serene Haven Residence",
        description: "A modern minimalist home with warm earthy tones and seamless functionality.",
        size: "4290 sqft",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
    },
];