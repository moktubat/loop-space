
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import ServiceDetails from "@/components/pages/Services/ServiceDetails";
import { getWorksForService } from "@/data/works";
import type { Metadata } from "next";

interface ServicePageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = services.find((item) => item.slug === slug);
    if (!service) return { title: "Service not found | Loop Space Studio" };

    return {
        title: `${service.title} | Loop Space Studio`,
        description: service.excerpt,
    };
}

export default async function ServicePage({
    params,
}: ServicePageProps) {
    const { slug } = await params;

    const service = services.find((item) => item.slug === slug);

    if (!service) {
        notFound();
    }

    const relatedServices = service.relatedServices
        .map((relatedSlug) =>
            services.find((item) => item.slug === relatedSlug)
        )
        .filter((item) => item !== undefined);

    return (
        <ServiceDetails
            service={service}
            relatedServices={relatedServices}
            projects={getWorksForService(service.slug)}
        />
    );
}
