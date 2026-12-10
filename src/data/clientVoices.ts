import reviewer1 from "@/assets/reviewer1.webp";
import reviewer2 from "@/assets/reviewer2.webp";
import publisher1 from "@/assets/publisher1.webp";
import publisher2 from "@/assets/publisher2.webp";
import publisher3 from "@/assets/publisher3.webp";
import publisher4 from "@/assets/publisher4.webp";

import type { Service } from "./services";
import type { VoiceItem } from "@/components/ui/ClientVoicesSlider";

/** Portraits from the assets folder, assigned in rotation to service testimonials. */
const PORTRAITS = [reviewer1, reviewer2, publisher1, publisher2, publisher3, publisher4];

/** Maps service testimonials to the home-page "Client Voices" card shape. */
export const toVoiceItems = (services: Service[]): VoiceItem[] =>
    services
        .flatMap((service) =>
            service.testimonials.map((t) => ({ t, serviceTitle: service.title }))
        )
        .map(({ t, serviceTitle }, i) => ({
            review: t.quote,
            reviewer: t.name ?? t.role,
            designation: t.name ? t.role : `${serviceTitle} Client`,
            image: PORTRAITS[i % PORTRAITS.length],
            rating: t.rating,
        }));
