import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProjectDetails from "@/components/pages/Works/ProjectDetails";
import { worksProjects, getWorkBySlug } from "@/data/works";
import { services } from "@/data/services";

interface ProjectPageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return worksProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = getWorkBySlug(slug);
    if (!project) return { title: "Project not found | Loop Space Studio" };

    return {
        title: `${project.title} | Loop Space Studio`,
        description: project.description,
    };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const index = worksProjects.findIndex((item) => item.slug === slug);

    if (index === -1) notFound();

    const project = worksProjects[index];
    const relatedServices = project.services
        .map((serviceSlug) => services.find((service) => service.slug === serviceSlug))
        .filter((service) => service !== undefined);

    const total = worksProjects.length;
    const prev = worksProjects[(index - 1 + total) % total];
    const next = worksProjects[(index + 1) % total];

    return (
        <ProjectDetails
            project={project}
            relatedServices={relatedServices}
            prev={prev}
            next={next}
        />
    );
}
