import type { ApartmentConditionId, FinishingLevelId } from "@/config/pricing";

export type ApartmentInput = {
  areaM2: number;
  bedrooms: number;
  bathrooms: number;
  livingRooms: number;
  regionId: string;
  condition: ApartmentConditionId;
};

export type EstimateInput = ApartmentInput & { levelId: FinishingLevelId };

export type Range = { low: number; likely: number; high: number };

export type EstimateResult = {
  labor: Range;
  materials: Range;
  total: Range;
  /** Total cost per square meter, rounded to the nearest 10 EGP */
  perM2: Range;
  laborShare: number;
  materialsShare: number;
  roomFactor: number;
};

export type BudgetStatusId = "limited" | "sufficient" | "above";

export type BudgetAssessment = {
  status: BudgetStatusId;
  budget: number;
  /** Amount missing to reach the low end of the range (0 when not limited) */
  toReachLow: number;
  /** Amount missing to reach the likely cost (0 when budget covers it) */
  toReachLikely: number;
  /** Amount above the high end of the range (0 when not above) */
  aboveHigh: number;
  /** 0 at the low end of the range, 1 at the high end (only meaningful when sufficient) */
  position: number;
  /** budget / likely cost */
  coverageOfLikely: number;
};
