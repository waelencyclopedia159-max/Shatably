import { ChevronDown } from "lucide-react";
import { APARTMENT_CONDITIONS, INPUT_LIMITS, REGIONS, type ApartmentConditionId } from "@/config/pricing";
import { cn } from "@/lib/cn";
import { toArabicNumber } from "@/lib/format";
import type { FieldErrors, WizardState } from "@/lib/estimate/wizard";
import { Field, describedBy, inputClasses } from "./Field";
import { NumberStepper } from "./NumberStepper";
import { RadioCardGroup } from "./RadioCardGroup";

type Props = { state: WizardState; errors: FieldErrors; onChange: (patch: Partial<WizardState>) => void };

export function StepApartment({ state, errors, onChange }: Props) {
  const l = INPUT_LIMITS;
  const areaHint = `المساحة الصافية للشقة بالمتر المربع، من ${toArabicNumber(l.area.min)} إلى ${toArabicNumber(l.area.max)} م²`;
  return (
    <div className="space-y-6">
      <Field id="field-area" label="مساحة الشقة" hint={areaHint} error={errors.area}>
        <div className="relative">
          <input
            id="field-area"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="مثال: ١٢٠"
            value={state.area}
            onChange={(e) => onChange({ area: e.target.value })}
            aria-invalid={!!errors.area}
            aria-describedby={describedBy("field-area", areaHint, errors.area)}
            data-invalid={errors.area ? "true" : undefined}
            className={cn(inputClasses(!!errors.area), "pe-14")}
          />
          <span className="pointer-events-none absolute inset-y-0 end-4 grid place-items-center font-bold text-ink-500">م²</span>
        </div>
      </Field>

      <div className="grid gap-3 sm:grid-cols-3">
        <NumberStepper label="غرف النوم" value={state.bedrooms} min={l.bedrooms.min} max={l.bedrooms.max} onChange={(v) => onChange({ bedrooms: v })} />
        <NumberStepper label="الحمامات" value={state.bathrooms} min={l.bathrooms.min} max={l.bathrooms.max} onChange={(v) => onChange({ bathrooms: v })} />
        <NumberStepper label="الصالات والريسبشن" value={state.livingRooms} min={l.livingRooms.min} max={l.livingRooms.max} onChange={(v) => onChange({ livingRooms: v })} />
      </div>

      <Field id="field-region" label="موقع الشقة" hint="اختار المحافظة اللي فيها الشقة" error={errors.region}>
        <div className="relative">
          <select
            id="field-region"
            value={state.regionId}
            onChange={(e) => onChange({ regionId: e.target.value })}
            aria-invalid={!!errors.region}
            aria-describedby={describedBy("field-region", "اختار المحافظة اللي فيها الشقة", errors.region)}
            data-invalid={errors.region ? "true" : undefined}
            className={cn(inputClasses(!!errors.region), "appearance-none pe-12")}
          >
            <option value="">اختار المحافظة</option>
            {REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute end-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" aria-hidden="true" />
        </div>
      </Field>

      <RadioCardGroup<ApartmentConditionId>
        id="field-condition"
        name="condition"
        legend="حالة الشقة دلوقتي"
        value={state.condition}
        error={errors.condition}
        onChange={(condition) => onChange({ condition })}
        options={Object.values(APARTMENT_CONDITIONS).map((c) => ({ value: c.id, title: c.label, description: c.description }))}
      />
    </div>
  );
}
