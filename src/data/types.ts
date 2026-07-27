/**
 * IndustryContent is the single contract every industry JSON file must satisfy.
 *
 * This is the architectural core of the whole app: every visual component
 * reads ONLY from this shape. Components never hard-code copy, colors, or
 * industry-specific logic. That means adding a brand-new industry is a
 * pure data operation — write one JSON file, register it, done. No
 * component code changes, no duplication, no per-industry branching.
 */

export type IndustryId = string;

export interface ThemeTokens {
  /** RGB triplets ("R G B") so Tailwind's <alpha-value> opacity trick works */
  primary: string;
  secondary: string;
  accent: string;
  surface: string;
  surfaceMuted: string;
  ink: string;
  inkMuted: string;
  radius: string;
  headingFont: GoogleFontName;
  bodyFont: GoogleFontName;
  /** Which built-in background mood to use behind the hero */
  mood: "warm" | "cool" | "luxury" | "energetic" | "clinical" | "nature";
}

export type GoogleFontName =
  | "Poppins"
  | "Playfair Display"
  | "Inter"
  | "Sora"
  | "DM Serif Display"
  | "Space Grotesk"
  | "Cormorant Garamond"
  | "Manrope";

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  icon: string; // lucide-react icon name
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number; // 1-5
  avatarSeed: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarSeed: string;
}

export interface GalleryItem {
  id: string;
  caption: string;
  query: string; // used to source a themed image
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  category: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  hours: string;
  mapQuery: string;
  whatsappNumber: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  keywords: string[];
  ogImageQuery: string;
  schemaType:
    | "LocalBusiness"
    | "Restaurant"
    | "Dentist"
    | "LegalService"
    | "RealEstateAgent"
    | "HealthAndBeautyBusiness"
    | "Hotel"
    | "SoftwareApplication";
}

export interface IndustryContent {
  id: IndustryId;
  category: string; // grouping used by the industry picker/search
  companyName: string;
  tagline: string;
  logoInitial: string;
  heroTitle: string;
  heroHighlight: string; // word/phrase within the title to gradient-highlight
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroImageQuery: string;
  aboutTitle: string;
  aboutBody: string;
  aboutImageQuery: string;
  theme: ThemeTokens;
  stats: Stat[];
  services: Service[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  pricing: PricingPlan[];
  faqs: FaqItem[];
  team: TeamMember[];
  blog: BlogPost[];
  contact: ContactInfo;
  ctaTitle: string;
  ctaSubtitle: string;
  seo: SeoConfig;
}
