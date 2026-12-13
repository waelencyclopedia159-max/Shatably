const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
const EXTENDED_INDIC = "۰۱۲۳۴۵۶۷۸۹";

/**
 * Parses a number typed by a customer: accepts Arabic-Indic digits (٠-٩), Persian digits,
 * thousands separators (, ٬ space) and the Arabic decimal separator (٫).
 * Returns null for anything that is not a plain non-negative number.
 */
export function parseLocalizedNumber(raw: string): number | null {
  const normalized = raw
    .replace(/[٠-٩]/g, (d) => String(ARABIC_INDIC.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(EXTENDED_INDIC.indexOf(d)))
    .replace(/٫/g, ".")
    .replace(/[,٬\s\u200f\u200e]/g, "");
  if (!/^\d+(\.\d+)?$/.test(normalized)) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}
