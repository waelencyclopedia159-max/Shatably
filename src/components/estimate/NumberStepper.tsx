import { Minus, Plus } from "lucide-react";
import { toArabicNumber } from "@/lib/format";

type Props = { label: string; value: number; min: number; max: number; onChange: (value: number) => void };

const btn =
  "grid h-10 w-10 place-items-center rounded-xl bg-white text-ink ring-1 ring-sand-300 transition hover:bg-sand-200 disabled:cursor-not-allowed disabled:opacity-35";

export function NumberStepper({ label, value, min, max, onChange }: Props) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-sand-100 p-3 sm:flex-col sm:items-stretch sm:p-4">
      <span className="font-bold">{label}</span>
      <div className="flex items-center justify-between gap-3 sm:mt-1">
        <button type="button" className={btn} aria-label={`تقليل ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <output aria-live="polite" className="min-w-8 text-center text-2xl font-extrabold">
          {toArabicNumber(value)}
        </output>
        <button type="button" className={btn} aria-label={`زيادة ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
