import {
  INPUT_LIMITS,
  getRegion,
  isConditionId,
  isLevelId,
  type ApartmentConditionId,
  type FinishingLevelId,
} from "@/config/pricing";
import { formatEGP, toArabicNumber } from "@/lib/format";
import { parseLocalizedNumber } from "./parse";
import type { ApartmentInput, EstimateInput } from "./types";

export type StepIndex = 0 | 1 | 2 | 3;

/** Wizard state. Number-like text fields are kept as strings exactly as the customer typed them. */
export type WizardState = {
  step: StepIndex;
  area: string;
  bedrooms: number;
  bathrooms: number;
  livingRooms: number;
  regionId: string;
  condition: ApartmentConditionId | null;
  levelId: FinishingLevelId | null;
  budget: string;
};

export const initialWizardState: WizardState = {
  step: 0,
  area: "",
  bedrooms: 3,
  bathrooms: 2,
  livingRooms: 1,
  regionId: "",
  condition: null,
  levelId: null,
  budget: "",
};

export type FieldErrors = Partial<Record<"area" | "region" | "condition" | "level" | "budget", string>>;

export function parseArea(raw: string): number | null {
  const value = parseLocalizedNumber(raw);
  const { min, max } = INPUT_LIMITS.area;
  return value !== null && value >= min && value <= max ? value : null;
}

export function parseBudget(raw: string): number | null {
  const value = parseLocalizedNumber(raw);
  const { min, max } = INPUT_LIMITS.budget;
  return value !== null && value >= min && value <= max ? Math.round(value) : null;
}

function validateApartment(state: WizardState): FieldErrors {
  const errors: FieldErrors = {};
  const { min, max } = INPUT_LIMITS.area;
  if (!state.area.trim()) errors.area = "اكتب مساحة الشقة";
  else if (parseArea(state.area) === null)
    errors.area = `المساحة لازم تكون رقم بين ${toArabicNumber(min)} و${toArabicNumber(max)} م²`;
  if (!getRegion(state.regionId)) errors.region = "اختار المحافظة";
  if (!state.condition) errors.condition = "اختار حالة الشقة";
  return errors;
}

function validateLevel(state: WizardState): FieldErrors {
  return state.levelId ? {} : { level: "اختار مستوى التشطيب" };
}

function validateBudget(state: WizardState): FieldErrors {
  if (!state.budget.trim()) return { budget: "اكتب ميزانيتك بالجنيه" };
  if (parseBudget(state.budget) === null) {
    const { min, max } = INPUT_LIMITS.budget;
    return { budget: `الميزانية لازم تكون رقم بين ${formatEGP(min)} و${formatEGP(max)}` };
  }
  return {};
}

/** Errors that block leaving the given step. The summary step re-checks everything. */
export function validateStep(state: WizardState, step: StepIndex): FieldErrors {
  if (step === 0) return validateApartment(state);
  if (step === 1) return validateLevel(state);
  if (step === 2) return validateBudget(state);
  return { ...validateApartment(state), ...validateLevel(state), ...validateBudget(state) };
}

export function toApartmentInput(state: WizardState): ApartmentInput | null {
  const areaM2 = parseArea(state.area);
  if (areaM2 === null || !getRegion(state.regionId) || !state.condition) return null;
  return {
    areaM2,
    bedrooms: state.bedrooms,
    bathrooms: state.bathrooms,
    livingRooms: state.livingRooms,
    regionId: state.regionId,
    condition: state.condition,
  };
}

export function toEstimateInput(state: WizardState): EstimateInput | null {
  const apartment = toApartmentInput(state);
  return apartment && state.levelId ? { ...apartment, levelId: state.levelId } : null;
}

const int = (value: unknown, min: number, max: number, fallback: number) =>
  typeof value === "number" && Number.isInteger(value) && value >= min && value <= max ? value : fallback;

/** Validates untrusted data (a saved draft) and returns a safe state, or null if unusable. */
export function sanitizeState(raw: unknown): WizardState | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  const limits = INPUT_LIMITS;
  const state: WizardState = {
    step: int(r.step, 0, 3, 0) as StepIndex,
    area: typeof r.area === "string" ? r.area.slice(0, 12) : "",
    bedrooms: int(r.bedrooms, limits.bedrooms.min, limits.bedrooms.max, initialWizardState.bedrooms),
    bathrooms: int(r.bathrooms, limits.bathrooms.min, limits.bathrooms.max, initialWizardState.bathrooms),
    livingRooms: int(r.livingRooms, limits.livingRooms.min, limits.livingRooms.max, initialWizardState.livingRooms),
    regionId: typeof r.regionId === "string" && getRegion(r.regionId) ? r.regionId : "",
    condition: isConditionId(r.condition) ? r.condition : null,
    levelId: isLevelId(r.levelId) ? r.levelId : null,
    budget: typeof r.budget === "string" ? r.budget.slice(0, 16) : "",
  };
  // Never restore into a step whose earlier steps are incomplete.
  for (let s = 0; s < state.step; s++) {
    if (Object.keys(validateStep(state, s as StepIndex)).length) {
      state.step = s as StepIndex;
      break;
    }
  }
  return state;
}
