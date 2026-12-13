import type { LucideIcon } from "lucide-react";

export type NavItem = { label: string; href: string };

export type SocialLink = { label: string; href: string; icon: "facebook" | "instagram" | "youtube" };

export type ProfessionalKind = "contractor" | "company" | "craftsman";

export type Professional = {
  slug: string;
  name: string;
  kind: ProfessionalKind;
  area: string;
  rating: number;
  reviews: number;
  yearsExperience: number;
  projectsDone: number;
  /** Starting price per square meter, EGP */
  pricePerM2From: number;
  /** Typical duration for a 120 m² apartment */
  weeksFor120: number;
  services: string[];
  summary: string;
  verified: boolean;
  /** Picks the palette of the generated portfolio thumbnails */
  artSeed: number;
};

export type ServiceCategory = {
  slug: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  featured?: boolean;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  place: string;
  project: string;
  level: string;
  rating: number;
  featured?: boolean;
};
