import type { StaticImageData } from "next/image";

import galleryImg1 from "@/assets/galleryImg1.jpg";
import galleryImg2 from "@/assets/galleryImg2.jpg";
import galleryImg3 from "@/assets/galleryImg3.jpg";
import galleryImg4 from "@/assets/galleryImg4.jpg";
import galleryImg5 from "@/assets/galleryImg5.webp";
import galleryImg6 from "@/assets/galleryImg6.webp";
import galleryImg7 from "@/assets/galleryImg7.webp";
import galleryImg8 from "@/assets/galleryImg8.webp";

import workImg2 from "@/assets/workImg2.webp";
import workImg4 from "@/assets/workImg4.webp";

import residentialImg1 from "@/assets/residentialImg1.webp";
import residentialImg2 from "@/assets/residentialImg2.webp";
import commercialImg1 from "@/assets/commercialImg1.webp";
import commercialImg2 from "@/assets/commercialImg2.webp";
import renovationImg1 from "@/assets/renovationImg1.webp";
import renovationImg2 from "@/assets/renovationImg2.webp";
import customImg1 from "@/assets/customImg1.webp";
import susDesign1 from "@/assets/susDesign1.webp";
import susDesign2 from "@/assets/susDesign2.webp";

import serviceImg1 from "@/assets/serviceImg1.webp";
import serviceImg3 from "@/assets/serviceImg3.webp";
import serviceImg4 from "@/assets/serviceImg4.webp";

import aboutImg1 from "@/assets/aboutImg1.webp";
import aboutImg2 from "@/assets/aboutImg2.webp";
import ourStory from "@/assets/ourStory.webp";

export type GalleryOrientation = "landscape" | "portrait" | "square";

export type GalleryCollectionId =
  | "residential"
  | "commercial"
  | "renovation"
  | "details";

export interface GalleryItem {
  id: string;
  image: StaticImageData;
  imageAlt: string;
  title: string;
  subtitle: string;
  category: string;
  collection: GalleryCollectionId;
  orientation: GalleryOrientation;
}

export interface GalleryCollection {
  id: GalleryCollectionId;
  label: string;
  description: string;
}

/**
 * Curated from the project's own asset library (`src/assets`) so the page
 * reuses local photography rather than external placeholders.
 * Orientation drives the asymmetric grid spans (see GalleryGrid).
 */
export const galleryItems: GalleryItem[] = [
  /* ── Residential ─────────────────────────────────────────── */
  {
    id: "g-01",
    image: galleryImg1,
    imageAlt: "Warm residential living room with layered natural light",
    title: "Quiet Mornings",
    subtitle: "Residential · Living Room",
    category: "Residential",
    collection: "residential",
    orientation: "landscape",
  },
  {
    id: "g-02",
    image: residentialImg1,
    imageAlt: "Contemporary home interior with refined finishes",
    title: "Soft Geometry",
    subtitle: "Residential · Interiors",
    category: "Residential",
    collection: "residential",
    orientation: "portrait",
  },
  {
    id: "g-03",
    image: galleryImg2,
    imageAlt: "Elegant dining space framed by ambient light",
    title: "Evening Table",
    subtitle: "Residential · Dining",
    category: "Residential",
    collection: "residential",
    orientation: "square",
  },
  {
    id: "g-04",
    image: customImg1,
    imageAlt: "Bespoke joinery and custom built-in detail",
    title: "Made to Fit",
    subtitle: "Residential · Joinery",
    category: "Residential",
    collection: "residential",
    orientation: "landscape",
  },
  {
    id: "g-05",
    image: residentialImg2,
    imageAlt: "Minimalist bedroom with textured soft furnishings",
    title: "Calm Living",
    subtitle: "Residential · Bedroom",
    category: "Residential",
    collection: "residential",
    orientation: "portrait",
  },
  {
    id: "g-06",
    image: galleryImg3,
    imageAlt: "Open plan living area blending texture and tone",
    title: "Open Plan",
    subtitle: "Residential · Living",
    category: "Residential",
    collection: "residential",
    orientation: "square",
  },

  /* ── Commercial ──────────────────────────────────────────── */
  {
    id: "g-07",
    image: commercialImg1,
    imageAlt: "Modern commercial interior with clean circulation",
    title: "Working Light",
    subtitle: "Commercial · Workplace",
    category: "Commercial",
    collection: "commercial",
    orientation: "portrait",
  },
  {
    id: "g-08",
    image: serviceImg1,
    imageAlt: "Commercial reception with tailored material palette",
    title: "First Impression",
    subtitle: "Commercial · Reception",
    category: "Commercial",
    collection: "commercial",
    orientation: "landscape",
  },
  {
    id: "g-09",
    image: commercialImg2,
    imageAlt: "Contemporary showroom with display lighting",
    title: "Showroom",
    subtitle: "Commercial · Retail",
    category: "Commercial",
    collection: "commercial",
    orientation: "square",
  },
  {
    id: "g-10",
    image: serviceImg3,
    imageAlt: "Office meeting space with modern furnishings",
    title: "Meeting Point",
    subtitle: "Commercial · Workspace",
    category: "Commercial",
    collection: "commercial",
    orientation: "landscape",
  },
  {
    id: "g-11",
    image: workImg2,
    imageAlt: "Commercial corridor with considered detailing",
    title: "Thresholds",
    subtitle: "Commercial · Circulation",
    category: "Commercial",
    collection: "commercial",
    orientation: "portrait",
  },
  {
    id: "g-12",
    image: serviceImg4,
    imageAlt: "Hospitality interior with warm ambient lighting",
    title: "After Hours",
    subtitle: "Commercial · Hospitality",
    category: "Commercial",
    collection: "commercial",
    orientation: "square",
  },

  /* ── Renovation ──────────────────────────────────────────── */
  {
    id: "g-13",
    image: renovationImg1,
    imageAlt: "Renovated interior with contemporary finishes",
    title: "Rethought",
    subtitle: "Renovation · Interiors",
    category: "Renovation",
    collection: "renovation",
    orientation: "landscape",
  },
  {
    id: "g-14",
    image: galleryImg4,
    imageAlt: "Updated living space with restored character",
    title: "Second Life",
    subtitle: "Renovation · Living",
    category: "Renovation",
    collection: "renovation",
    orientation: "square",
  },
  {
    id: "g-15",
    image: renovationImg2,
    imageAlt: "Refurbished room with new material palette",
    title: "New Palette",
    subtitle: "Renovation · Materials",
    category: "Renovation",
    collection: "renovation",
    orientation: "portrait",
  },
  {
    id: "g-16",
    image: galleryImg5,
    imageAlt: "Restored interior with layered lighting",
    title: "Warm Return",
    subtitle: "Renovation · Detail",
    category: "Renovation",
    collection: "renovation",
    orientation: "landscape",
  },
  {
    id: "g-17",
    image: workImg4,
    imageAlt: "Renovated space blending old and new",
    title: "Layered",
    subtitle: "Renovation · Space",
    category: "Renovation",
    collection: "renovation",
    orientation: "portrait",
  },
  {
    id: "g-18",
    image: galleryImg6,
    imageAlt: "Renovated kitchen with natural stone surfaces",
    title: "Stone & Light",
    subtitle: "Renovation · Kitchen",
    category: "Renovation",
    collection: "renovation",
    orientation: "square",
  },

  /* ── Details ─────────────────────────────────────────────── */
  {
    id: "g-19",
    image: galleryImg7,
    imageAlt: "Close-up of material texture and surface detail",
    title: "Tactile",
    subtitle: "Detail · Material",
    category: "Details",
    collection: "details",
    orientation: "square",
  },
  {
    id: "g-20",
    image: galleryImg8,
    imageAlt: "Detail of joinery, hardware and finish",
    title: "Precision",
    subtitle: "Detail · Finishing",
    category: "Details",
    collection: "details",
    orientation: "landscape",
  },
  {
    id: "g-21",
    image: aboutImg1,
    imageAlt: "Studio interior with curated objects and fabrics",
    title: "Curated",
    subtitle: "Detail · Styling",
    category: "Details",
    collection: "details",
    orientation: "portrait",
  },
  {
    id: "g-22",
    image: susDesign1,
    imageAlt: "Sustainable material palette with natural textures",
    title: "Natural Order",
    subtitle: "Detail · Sustainability",
    category: "Details",
    collection: "details",
    orientation: "square",
  },
  {
    id: "g-23",
    image: aboutImg2,
    imageAlt: "Furniture detail with warm wood and soft light",
    title: "Warm Grain",
    subtitle: "Detail · Furniture",
    category: "Details",
    collection: "details",
    orientation: "landscape",
  },
  {
    id: "g-24",
    image: susDesign2,
    imageAlt: "Detail of an eco-conscious interior scheme",
    title: "Green Line",
    subtitle: "Detail · Sustainability",
    category: "Details",
    collection: "details",
    orientation: "portrait",
  },
];

export const galleryCollections: GalleryCollection[] = [
  {
    id: "residential",
    label: "Residential",
    description: "Homes designed around the rhythm of everyday life.",
  },
  {
    id: "commercial",
    label: "Commercial",
    description: "Workplaces, showrooms and hospitality spaces with a point of view.",
  },
  {
    id: "renovation",
    label: "Renovation",
    description: "Existing structures reimagined with new light, grain and purpose.",
  },
  {
    id: "details",
    label: "Details",
    description: "The materials, textures and finishes that make a room feel finished.",
  },
];

/** Wide showcase picks for the editorial "featured stories" block. */
export const galleryFeatured = [
  {
    id: "f-01",
    image: galleryImg1,
    imageAlt: "Sunlit living room with layered textiles",
    title: "Sunlit living",
    tag: "Residential",
  },
  {
    id: "f-02",
    image: commercialImg1,
    imageAlt: "Commercial workspace with natural light",
    title: "Working light",
    tag: "Commercial",
  },
  {
    id: "f-03",
    image: ourStory,
    imageAlt: "Studio team reviewing a design scheme",
    title: "Inside the studio",
    tag: "Process",
  },
];

/** Counter figures — small editorial numbers beside the intro. */
export const galleryStats = [
  { value: "120+", label: "Spaces photographed" },
  { value: "18", label: "Years of practice" },
  { value: "4", label: "Design disciplines" },
];
