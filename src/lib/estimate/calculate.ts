import {
  APARTMENT_CONDITIONS,
  DEFAULT_REGION,
  FINISHING_LEVELS,
  FINISHING_LEVEL_IDS,
  PRICING,
  getRegion,
  type FinishingLevelId,
} from "@/config/pricing";
import type { ApartmentInput, BudgetAssessment, EstimateInput, EstimateResult, Range } from "./types";

const roundTo = (value: number, step: number) => Math.round(value / step) * step;
const ceilTo = (value: number, step: number) => Math.ceil(value / step) * step;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Adjusts for bathrooms and rooms that are above or below what is typical for the area. */
export function roomFactor({ areaM2, bedrooms, bathrooms, livingRooms }: ApartmentInput): number {
  const c = PRICING.roomAdjustment;
  const typicalBathrooms = Math.max(1, Math.round(areaM2 / c.areaPerBathroom));
  const typicalRooms = Math.max(2, Math.round(areaM2 / c.areaPerRoom));
  const factor = 1 + (bathrooms - typicalBathrooms) * c.bathroomStep + (bedrooms + livingRooms - typicalRooms) * c.roomStep;
  return clamp(factor, c.minFactor, c.maxFactor);
}

const roundRange = (r: Range, step: number): Range => ({
  low: roundTo(r.low, step),
  likely: roundTo(r.likely, step),
  high: roundTo(r.high, step),
});

const sumRanges = (a: Range, b: Range): Range => ({
  low: a.low + b.low,
  likely: a.likely + b.likely,
  high: a.high + b.high,
});

/**
 * Preliminary cost estimate.
 *   part (labor | materials) = area x level rate x condition scope x region multiplier x room factor
 * Labor and materials are rounded separately and then added, so the parts always sum to the total.
 */
export function calculateEstimate(input: EstimateInput): EstimateResult {
  const level = FINISHING_LEVELS[input.levelId];
  const condition = APARTMENT_CONDITIONS[input.condition];
  const region = getRegion(input.regionId) ?? DEFAULT_REGION;
  const factor = roomFactor(input);

  const part = (rate: number, scope: number, regionMultiplier: number): Range => {
    const likely = input.areaM2 * rate * scope * regionMultiplier * factor;
    return { low: likely * PRICING.range.low, likely, high: likely * PRICING.range.high };
  };

  const labor = roundRange(part(level.rate.labor, condition.scope.labor, region.labor), PRICING.roundTo);
  const materials = roundRange(part(level.rate.materials, condition.scope.materials, region.materials), PRICING.roundTo);
  const total = sumRanges(labor, materials);

  return {
    labor,
    materials,
    total,
    perM2: roundRange(
      { low: total.low / input.areaM2, likely: total.likely / input.areaM2, high: total.high / input.areaM2 },
      10,
    ),
    laborShare: labor.likely / total.likely,
    materialsShare: materials.likely / total.likely,
    roomFactor: factor,
  };
}

/** Compares the customer's budget with the estimated range: limited, sufficient, or above the range. */
export function assessBudget(budget: number, total: Range): BudgetAssessment {
  const status = budget < total.low ? "limited" : budget > total.high ? "above" : "sufficient";
  const span = total.high - total.low;
  return {
    status,
    budget,
    toReachLow: Math.max(0, total.low - budget),
    toReachLikely: Math.max(0, total.likely - budget),
    aboveHigh: Math.max(0, budget - total.high),
    position: span > 0 ? clamp((budget - total.low) / span, 0, 1) : 0.5,
    coverageOfLikely: budget / total.likely,
  };
}

export type LevelComparison = {
  levelId: FinishingLevelId;
  estimate: EstimateResult;
  assessment: BudgetAssessment;
};

/** Evaluates the same apartment and budget against every finishing level. */
export function compareLevels(apartment: ApartmentInput, budget: number): LevelComparison[] {
  return FINISHING_LEVEL_IDS.map((levelId) => {
    const estimate = calculateEstimate({ ...apartment, levelId });
    return { levelId, estimate, assessment: assessBudget(budget, estimate.total) };
  });
}

/** The most premium level whose estimated range the budget reaches, or null if none. */
export function bestAffordableLevel(comparisons: LevelComparison[]): FinishingLevelId | null {
  const affordable = comparisons.filter((c) => c.assessment.status !== "limited");
  return affordable.length ? affordable[affordable.length - 1].levelId : null;
}

export type BudgetSuggestion = { id: "low" | "likely" | "high" | "buffer"; label: string; value: number };

/** Quick budget chips derived from the estimate, rounded up so each one actually covers its target. */
export function budgetSuggestions(total: Range): BudgetSuggestion[] {
  const step = PRICING.budgetSuggestionStep;
  const all: BudgetSuggestion[] = [
    { id: "low", label: "أقل تكلفة متوقعة", value: ceilTo(total.low, step) },
    { id: "likely", label: "التكلفة المتوقعة", value: ceilTo(total.likely, step) },
    { id: "high", label: "أعلى تكلفة متوقعة", value: ceilTo(total.high, step) },
    { id: "buffer", label: "المتوقعة + ١٠٪ احتياطي", value: ceilTo(total.likely * (1 + PRICING.contingency), step) },
  ];
  const seen = new Set<number>();
  return all.filter((s) => (seen.has(s.value) ? false : (seen.add(s.value), true)));
}
