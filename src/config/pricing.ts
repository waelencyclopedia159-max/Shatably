/**
 * Pricing configuration for the preliminary cost estimator.
 *
 * Every number below is an EDITABLE PLACEHOLDER, not market data. Replace them with
 * figures from real project data / the admin pricing manager before launch.
 * All rates are in Egyptian pounds (EGP) per square meter of apartment area.
 */

export const FINISHING_LEVEL_IDS = ["economic", "standard", "premium", "luxury"] as const;
export type FinishingLevelId = (typeof FINISHING_LEVEL_IDS)[number];

export const CONDITION_IDS = ["unfinished", "semiFinished", "renovation"] as const;
export type ApartmentConditionId = (typeof CONDITION_IDS)[number];

export type CostRate = { labor: number; materials: number };

export type FinishingLevelConfig = {
  id: FinishingLevelId;
  label: string;
  description: string;
  highlights: string[];
  /** Cost per m² for a fully unfinished apartment (the reference scope), split into labor and materials. */
  rate: CostRate;
};

export const FINISHING_LEVELS: Record<FinishingLevelId, FinishingLevelConfig> = {
  economic: {
    id: "economic",
    label: "تشطيب اقتصادي",
    description: "تشطيب أساسي نظيف بخامات محلية بسيطة، مناسب للميزانيات المحدودة.",
    highlights: ["سيراميك محلي", "دهانات عادية", "أدوات صحية أساسية"],
    rate: { labor: 1800, materials: 3200 },
  },
  standard: {
    id: "standard",
    label: "تشطيب متوسط",
    description: "خامات جيدة وتفاصيل متوازنة بين السعر والجودة، وهو الأكتر طلبًا.",
    highlights: ["سيراميك وبورسلين جيد", "دهانات عالية التغطية", "أدوات صحية متوسطة"],
    rate: { labor: 2300, materials: 4700 },
  },
  premium: {
    id: "premium",
    label: "تشطيب سوبر لوكس",
    description: "خامات ممتازة وتفاصيل ديكور مثل الجبس بورد والإضاءة المخفية.",
    highlights: ["بورسلين فاخر", "جبس بورد وإضاءة", "أدوات صحية عالية"],
    rate: { labor: 3000, materials: 7000 },
  },
  luxury: {
    id: "luxury",
    label: "تشطيب فاخر",
    description: "خامات مستوردة وتفاصيل دقيقة وتشطيبات خاصة على أعلى مستوى.",
    highlights: ["رخام وخامات مستوردة", "ديكورات وإضاءة خاصة", "أبواب ونجارة فاخرة"],
    rate: { labor: 4000, materials: 11000 },
  },
};

export type ApartmentConditionConfig = {
  id: ApartmentConditionId;
  label: string;
  description: string;
  /** Share of the reference scope that still has to be done, applied separately to labor and materials. */
  scope: { labor: number; materials: number };
};

export const APARTMENT_CONDITIONS: Record<ApartmentConditionId, ApartmentConditionConfig> = {
  unfinished: {
    id: "unfinished",
    label: "غير مشطّبة (على الطوب)",
    description: "الشقة محتاجة تشطيب كامل من التأسيس لآخر لمسة.",
    scope: { labor: 1, materials: 1 },
  },
  semiFinished: {
    id: "semiFinished",
    label: "نص تشطيب",
    description: "المحارة والتأسيسات موجودة، والمطلوب باقي التشطيبات.",
    scope: { labor: 0.6, materials: 0.55 },
  },
  renovation: {
    id: "renovation",
    label: "تحتاج تجديد",
    description: "شقة متشطبة قبل كده، ومحتاجة تكسير وتجديد كلي أو جزئي.",
    scope: { labor: 0.8, materials: 0.5 },
  },
};

export type Region = { id: string; label: string; labor: number; materials: number };

/** Governorate multipliers on top of the base rates (1 = Cairo/Giza level). */
export const REGIONS: readonly Region[] = [
  { id: "cairo", label: "القاهرة", labor: 1, materials: 1 },
  { id: "giza", label: "الجيزة", labor: 1, materials: 1 },
  { id: "alexandria", label: "الإسكندرية", labor: 0.95, materials: 0.98 },
  { id: "qalyubia", label: "القليوبية", labor: 0.93, materials: 0.98 },
  { id: "sharqia", label: "الشرقية", labor: 0.88, materials: 0.97 },
  { id: "dakahlia", label: "الدقهلية", labor: 0.88, materials: 0.97 },
  { id: "gharbia", label: "الغربية", labor: 0.88, materials: 0.97 },
  { id: "monufia", label: "المنوفية", labor: 0.86, materials: 0.96 },
  { id: "beheira", label: "البحيرة", labor: 0.87, materials: 0.97 },
  { id: "kafr-el-sheikh", label: "كفر الشيخ", labor: 0.85, materials: 0.96 },
  { id: "damietta", label: "دمياط", labor: 0.88, materials: 0.97 },
  { id: "port-said", label: "بورسعيد", labor: 0.92, materials: 0.98 },
  { id: "ismailia", label: "الإسماعيلية", labor: 0.9, materials: 0.97 },
  { id: "suez", label: "السويس", labor: 0.9, materials: 0.97 },
  { id: "north-sinai", label: "شمال سيناء", labor: 0.92, materials: 1.03 },
  { id: "south-sinai", label: "جنوب سيناء", labor: 1.05, materials: 1.05 },
  { id: "fayoum", label: "الفيوم", labor: 0.84, materials: 0.96 },
  { id: "beni-suef", label: "بني سويف", labor: 0.84, materials: 0.96 },
  { id: "minya", label: "المنيا", labor: 0.82, materials: 0.96 },
  { id: "assiut", label: "أسيوط", labor: 0.82, materials: 0.96 },
  { id: "sohag", label: "سوهاج", labor: 0.8, materials: 0.96 },
  { id: "qena", label: "قنا", labor: 0.8, materials: 0.96 },
  { id: "luxor", label: "الأقصر", labor: 0.85, materials: 0.98 },
  { id: "aswan", label: "أسوان", labor: 0.85, materials: 1 },
  { id: "red-sea", label: "البحر الأحمر", labor: 1.05, materials: 1.05 },
  { id: "new-valley", label: "الوادي الجديد", labor: 0.85, materials: 1.04 },
  { id: "matrouh", label: "مطروح", labor: 0.95, materials: 1.04 },
];

export const DEFAULT_REGION = REGIONS[0];
export const getRegion = (id: string) => REGIONS.find((r) => r.id === id);

export const PRICING = {
  /** Low / high ends of the displayed range, as multiples of the likely cost. */
  range: { low: 0.9, high: 1.15 },
  /** Every displayed amount is rounded to this step (EGP). */
  roundTo: 1000,
  /**
   * Bathrooms and rooms above or below what is typical for the area change the price.
   * Typical counts are derived from the area (one bathroom per `areaPerBathroom` m²,
   * one bedroom/living room per `areaPerRoom` m²).
   */
  roomAdjustment: {
    areaPerBathroom: 55,
    bathroomStep: 0.03,
    areaPerRoom: 30,
    roomStep: 0.012,
    minFactor: 0.85,
    maxFactor: 1.25,
  },
  /** Quick-suggestion amounts are rounded up to this step (EGP). */
  budgetSuggestionStep: 10000,
  /** Extra buffer suggested on top of the likely cost for surprises found during inspection. */
  contingency: 0.1,
} as const;

export const INPUT_LIMITS = {
  area: { min: 30, max: 600 },
  bedrooms: { min: 0, max: 10 },
  bathrooms: { min: 1, max: 6 },
  livingRooms: { min: 0, max: 4 },
  budget: { min: 50000, max: 200000000 },
} as const;

export const isLevelId = (v: unknown): v is FinishingLevelId => FINISHING_LEVEL_IDS.includes(v as FinishingLevelId);
export const isConditionId = (v: unknown): v is ApartmentConditionId => CONDITION_IDS.includes(v as ApartmentConditionId);
