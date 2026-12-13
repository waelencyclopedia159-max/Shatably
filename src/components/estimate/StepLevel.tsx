import { Check } from "lucide-react";
import { FINISHING_LEVELS, FINISHING_LEVEL_IDS, type FinishingLevelId } from "@/config/pricing";
import { formatEGPRange } from "@/lib/format";
import { calculateEstimate } from "@/lib/estimate/calculate";
import type { ApartmentInput } from "@/lib/estimate/types";
import type { FieldErrors, WizardState } from "@/lib/estimate/wizard";
import { RadioCardGroup } from "./RadioCardGroup";

type Props = {
  state: WizardState;
  errors: FieldErrors;
  apartment: ApartmentInput | null;
  onChange: (patch: Partial<WizardState>) => void;
};

export function StepLevel({ state, errors, apartment, onChange }: Props) {
  return (
    <RadioCardGroup<FinishingLevelId>
      id="field-level"
      name="level"
      legend="اختار مستوى التشطيب اللي يناسبك"
      value={state.levelId}
      error={errors.level}
      columns="sm:grid-cols-2"
      onChange={(levelId) => onChange({ levelId })}
      options={FINISHING_LEVEL_IDS.map((id) => {
        const level = FINISHING_LEVELS[id];
        const estimate = apartment ? calculateEstimate({ ...apartment, levelId: id }) : null;
        return {
          value: id,
          title: level.label,
          description: level.description,
          extra: (
            <>
              <ul className="mt-3 space-y-1 text-sm">
                {level.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              {estimate && (
                <div className="mt-4 rounded-xl bg-sand-100 p-3">
                  <span className="block text-xs text-ink-500">التكلفة التقريبية لشقتك</span>
                  <b className="block">{formatEGPRange(estimate.total.low, estimate.total.high)}</b>
                  <span className="block text-xs text-ink-500">
                    حوالي {formatEGPRange(estimate.perM2.low, estimate.perM2.high)} للمتر
                  </span>
                </div>
              )}
            </>
          ),
        };
      })}
    />
  );
}
