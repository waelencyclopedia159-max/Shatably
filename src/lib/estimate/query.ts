import { INPUT_LIMITS, getRegion, isConditionId, isLevelId } from "@/config/pricing";
import { parseLocalizedNumber } from "./parse";
import { parseArea, parseBudget } from "./wizard";
import type { EstimateInput } from "./types";

export type EstimateRequest = { input: EstimateInput; budget: number };

/** Serializes a finished request for the professionals page (URL = shareable, no account needed). */
export function toSearchParams({ input, budget }: EstimateRequest): URLSearchParams {
  return new URLSearchParams({
    area: String(input.areaM2),
    beds: String(input.bedrooms),
    baths: String(input.bathrooms),
    living: String(input.livingRooms),
    region: input.regionId,
    cond: input.condition,
    level: input.levelId,
    budget: String(budget),
  });
}

type RawParams = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function intParam(v: string | undefined, min: number, max: number): number | null {
  const n = v === undefined ? null : parseLocalizedNumber(v);
  return n !== null && Number.isInteger(n) && n >= min && n <= max ? n : null;
}

/** Parses and validates the request from URL params. Returns null unless everything is valid. */
export function parseSearchParams(params: RawParams): EstimateRequest | null {
  const l = INPUT_LIMITS;
  const areaM2 = parseArea(first(params.area) ?? "");
  const budget = parseBudget(first(params.budget) ?? "");
  const bedrooms = intParam(first(params.beds), l.bedrooms.min, l.bedrooms.max);
  const bathrooms = intParam(first(params.baths), l.bathrooms.min, l.bathrooms.max);
  const livingRooms = intParam(first(params.living), l.livingRooms.min, l.livingRooms.max);
  const regionId = first(params.region) ?? "";
  const condition = first(params.cond);
  const levelId = first(params.level);

  if (
    areaM2 === null || budget === null || bedrooms === null || bathrooms === null || livingRooms === null ||
    !getRegion(regionId) || !isConditionId(condition) || !isLevelId(levelId)
  ) {
    return null;
  }
  return { budget, input: { areaM2, bedrooms, bathrooms, livingRooms, regionId, condition, levelId } };
}
