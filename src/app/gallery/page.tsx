import GalleryHero from "@/components/pages/Gallery/GalleryHero";
import GalleryGrid from "@/components/pages/Gallery/GalleryGrid";
import GalleryFeatured from "@/components/pages/Gallery/GalleryFeatured";
import CTABox from "@/components/ui/CTABox";

const page = () => {
    return (
        <div>
            <GalleryHero />
            <GalleryGrid />
            <GalleryFeatured />
            <CTABox
                title="Have a space in mind?"
                description="Bring us a brief, a floor plan or just a feeling. We will help you shape it into a space worth photographing."
                buttonText="Start a project"
                buttonLink="/contact"
                reveal={false}
            />
        </div>
    );
};

export default page;
