import { cn } from "@/lib/cn";
import { FINISHING_LEVELS, type FinishingLevelId } from "@/config/pricing";
import { formatEGP } from "@/lib/format";
import { assessBudget, bestAffordableLevel, budgetSuggestions, compareLevels } from "@/lib/estimate/calculate";
import type { ApartmentInput, EstimateResult } from "@/lib/estimate/types";
import type { FieldErrors, WizardState } from "@/lib/estimate/wizard";
import { BudgetStatusCard } from "./BudgetStatusCard";
import { CostBreakdown } from "./CostBreakdown";
import { Disclaimer } from "./Disclaimer";
import { Field, describedBy, inputClasses } from "./Field";
import { LevelComparison } from "./LevelComparison";

type Props = {
  state: WizardState;
  errors: FieldErrors;
  apartment: ApartmentInput | null;
  estimate: EstimateResult | null;
  budget: number | null;
  onChange: (patch: Partial<WizardState>) => void;
};

export function StepBudget({ state, errors, apartment, estimate, budget, onChange }: Props) {
  const hint = "اكتب المبلغ بالجنيه المصري، أو اختار من الاقتراحات تحت";
  const suggestions = estimate ? budgetSuggestions(estimate.total) : [];
  const rows = apartment && budget !== null ? compareLevels(apartment, budget) : null;

  return (
    <div className="space-y-6">
      <Field id="field-budget" label="ميزانيتك المتاحة للتشطيب" hint={hint} error={errors.budget}>
        <div className="relative">
          <input
            id="field-budget"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="مثال: ٨٥٠٠٠٠"
            value={state.budget}
            onChange={(e) => onChange({ budget: e.target.value })}
            aria-invalid={!!errors.budget}
            aria-describedby={describedBy("field-budget", hint, errors.budget)}
            data-invalid={errors.budget ? "true" : undefined}
            className={cn(inputClasses(!!errors.budget), "pe-16")}
          />
          <span className="pointer-events-none absolute inset-y-0 end-4 grid place-items-center font-bold text-ink-500">ج.م</span>
        </div>
        {budget !== null && <p className="mt-1.5 text-sm font-bold text-gold-600">= {formatEGP(budget)}</p>}
      </Field>

      {suggestions.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-bold text-ink-500">اقتراحات سريعة</p>
          <ul className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  aria-pressed={budget === s.value}
                  onClick={() => onChange({ budget: String(s.value) })}
                  className={cn(
                    "rounded-full border-2 px-4 py-2 text-sm font-bold transition",
                    budget === s.value ? "border-gold bg-sand-100" : "border-sand-200 bg-white hover:border-sand-400",
                  )}
                >
                  {s.label}
                  <span className="ms-2 text-ink-500">{formatEGP(s.value)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {estimate && <CostBreakdown estimate={estimate} />}
      {estimate && budget !== null && <BudgetStatusCard assessment={assessBudget(budget, estimate.total)} total={estimate.total} />}
      {rows && (
        <LevelComparison
          rows={rows}
          current={state.levelId}
          best={bestAffordableLevel(rows)}
          onSelect={(levelId: FinishingLevelId) => onChange({ levelId })}
        />
      )}
      {state.levelId && estimate && (
        <p className="text-sm text-ink-500">
          التقدير على مستوى <b>{FINISHING_LEVELS[state.levelId].label}</b>. تقدر تغيّر المستوى من القائمة اللي فوق وهيتحدّث الحساب فورًا.
        </p>
      )}
      <Disclaimer />
    </div>
  );
}
