// Shared, client-safe CMS types + seed fallbacks.
import { seedMedia } from "@/data/media";
import {
  seedSettings,
  seedServices,
  seedProjects,
  seedTestimonials,
  seedFaqs,
} from "@/data/content";

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export type MediaItem = {
  id?: string;
  url: string;
  kind: string;
  category: string;
  title?: string | null;
  alt?: string | null;
  poster_url?: string | null;
  caption?: string | null;
  featured?: boolean;
  project_slug?: string | null;
  service_slug?: string | null;
  landscape?: boolean;
  sort: number;
  published?: boolean;
};

export type Service = {
  id?: string;
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  summary: string;
  description: string;
  features: string[];
  process: { title: string; body: string }[];
  banner_url: string | null;
  media_category: string | null;
  video_url?: string | null;
  video_poster_url?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
  sort: number;
};

export type Project = {
  id?: string;
  slug: string;
  title: string;
  category: string;
  client: string | null;
  location: string | null;
  year: string | null;
  summary: string;
  description: string;
  scope: string[];
  cover_url: string | null;
  gallery: string[];
  video_url?: string | null;
  video_poster_url?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
  featured: boolean;
  sort: number;
};

export type Testimonial = {
  id?: string;
  name: string;
  role: string | null;
  quote: string;
  rating: number;
  sort: number;
};

export type Faq = { id?: string; question: string; answer: string; sort: number };

export type Company = {
  name: string;
  short_name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  service_area: string;
};

export type HomeContent = {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primary_cta: string;
  secondary_cta: string;
  hero_image: string;
  about_image?: string;
  stats: { label: string; value: number; suffix: string }[];
  trust?: string[];
  trust_title?: string;
  trust_body?: string;
  why: { title: string; body: string }[];
};

export type AboutContent = {
  intro: string;
  story: string;
  values: { title: string; body: string }[];
  certifications: string[];
  image: string;
};

export type SocialContent = {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  tiktok?: string;
  youtube?: string;
  x?: string;
};

export type SeoContent = {
  site_title: string;
  site_description: string;
  keywords: string;
};

export type SiteContent = {
  settings: Record<string, Record<string, Json>>;
  services: Service[];
  projects: Project[];
  media: MediaItem[];
  testimonials: Testimonial[];
  faqs: Faq[];
};

export const fallbackSettings = Object.fromEntries(
  seedSettings.map((s) => [s.key, s.value]),
) as unknown as Record<string, Record<string, Json>>;

export const fallbackContent: SiteContent = {
  settings: fallbackSettings,
  services: seedServices as unknown as Service[],
  projects: seedProjects as unknown as Project[],
  media: seedMedia as unknown as MediaItem[],
  testimonials: seedTestimonials as unknown as Testimonial[],
  faqs: seedFaqs as unknown as Faq[],
};

export const company = (c: SiteContent): Company =>
  (c.settings["company"] ?? fallbackSettings["company"]) as unknown as Company;
export const homeContent = (c: SiteContent): HomeContent =>
  (c.settings["home"] ?? fallbackSettings["home"]) as unknown as HomeContent;
export const aboutContent = (c: SiteContent): AboutContent =>
  (c.settings["about"] ?? fallbackSettings["about"]) as unknown as AboutContent;
export const socialContent = (c: SiteContent): SocialContent =>
  (c.settings["social"] ?? fallbackSettings["social"] ?? {}) as unknown as SocialContent;
export const seoContent = (c: SiteContent): SeoContent =>
  (c.settings["seo"] ?? fallbackSettings["seo"]) as unknown as SeoContent;

export const SITE_URL = "https://brillianz-engineering.lovable.app";

export const WHATSAPP_MESSAGE =
  "Hello Brillianz Engineering Works, I would like to request a quotation.";

export const waLink = (whatsapp: string, text = WHATSAPP_MESSAGE) =>
  `https://wa.me/${(whatsapp || "").replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

export const CATEGORY_LABELS: Record<string, string> = {
  "water-towers": "Water Towers",
  solar: "Solar Power",
  plumbing: "Plumbing",
  electrical: "Electrical",
  tiles: "Tiles & Finishes",
  general: "General Fittings",
};

/** Fixed filter order used on the projects portfolio. */
export const PROJECT_CATEGORIES = [
  "tiles",
  "electrical",
  "plumbing",
  "water-towers",
  "solar",
  "general",
] as const;

export const telLink = (phone: string) => `tel:${(phone || "").replace(/[^\d+]/g, "")}`;

export const categoryLabel = (c: string) => CATEGORY_LABELS[c] ?? c;
