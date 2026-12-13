import type { NavItem, SocialLink } from "@/types";

/**
 * Central site configuration.
 * TODO before launch: replace the placeholder phone, WhatsApp, email and social handles.
 */
export const siteConfig = {
  name: "شطبلي",
  description:
    "شطبلي منصة مصرية بتربط أصحاب الشقق بأحسن فنيين ومقاولين التشطيب. احسب تكلفة تشطيب شقتك على قد ميزانيتك، وقارن الأسعار والتقييمات وصور الأعمال.",
  nav: [
    { label: "الرئيسية", href: "/" },
    { label: "كيف نعمل", href: "/#how" },
    { label: "الفنيين", href: "/#professionals" },
    { label: "الخدمات", href: "/#services" },
    { label: "آراء العملاء", href: "/#testimonials" },
    { label: "تواصل معنا", href: "/#contact" },
  ] satisfies NavItem[],
  contact: {
    phoneDisplay: "+20 100 000 0000",
    phoneHref: "tel:+201000000000",
    whatsappHref: "https://wa.me/201000000000",
    email: "hello@shatably.com",
    address: "القاهرة، جمهورية مصر العربية",
    hours: "يوميًا من ٩ صباحًا إلى ٩ مساءً",
  },
  socials: [
    { label: "فيسبوك", href: "https://www.facebook.com/shatably", icon: "facebook" },
    { label: "إنستجرام", href: "https://www.instagram.com/shatably", icon: "instagram" },
    { label: "يوتيوب", href: "https://www.youtube.com/@shatably", icon: "youtube" },
  ] satisfies SocialLink[],
  /** Example shown in the hero card; computed with the same engine as the calculator. */
  sampleEstimate: {
    areaLabel: "التجمع الخامس",
    budget: 850000,
    input: {
      areaM2: 120,
      bedrooms: 3,
      bathrooms: 2,
      livingRooms: 1,
      regionId: "cairo",
      condition: "unfinished" as const,
      levelId: "standard" as const,
    },
  },
};
