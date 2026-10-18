import CreativityIcon from "@/assets/creativity.svg";
import CollaborationIcon from "@/assets/collaboration.svg";
import SustainabilityIcon from "@/assets/sustainability.svg";
import ExcellenceIcon from "@/assets/excellence.svg";
import IntegrityIcon from "@/assets/integrity.svg";
import InnovationIcon from "@/assets/innovation.svg";

export interface CompanyValue {
    title: string;
    Icon: React.FC;
    description: string;
}

export const companyValues: CompanyValue[] = [
    {
        title: "Creativity",
        Icon: CreativityIcon,
        description:
            "We foster a culture of innovation, where fresh ideas and unique designs take the lead. Our approach ensures each project is distinct and inspiring.",
    },
    {
        title: "Collaboration",
        Icon: CollaborationIcon,
        description:
            "We believe in teamwork. By working closely with clients and partners, we ensure every vision is realized and the best solutions are achieved.",
    },
    {
        title: "Sustainability",
        Icon: SustainabilityIcon,
        description:
            "We design with the environment in mind, using sustainable materials and energy-efficient solutions to create beautiful, eco-conscious spaces.",
    },
    {
        title: "Excellence",
        Icon: ExcellenceIcon,
        description:
            "Every project is approached with meticulous attention to detail, delivering high-quality results that exceed expectations and stand the test of time.",
    },
    {
        title: "Integrity",
        Icon: IntegrityIcon,
        description:
            "Transparency and honesty guide our work. We build trust through clear communication, ethical practices, and reliability.",
    },
    {
        title: "Innovation",
        Icon: InnovationIcon,
        description:
            "We embrace the latest technologies and trends, ensuring our designs are modern, forward-thinking, and adaptable to clients' needs.",
    },
];