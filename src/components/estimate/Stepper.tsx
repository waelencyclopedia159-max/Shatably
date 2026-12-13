import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { toArabicNumber } from "@/lib/format";
import type { StepIndex } from "@/lib/estimate/wizard";

export const STEP_LABELS = ["بيانات الشقة", "مستوى التشطيب", "الميزانية", "الملخص"] as const;

type Props = { current: StepIndex; onGo: (step: StepIndex) => void };

export function Stepper({ current, onGo }: Props) {
  return (
    <nav aria-label="خطوات حساب التكلفة">
      <ol className="grid grid-cols-4 gap-2">
        {STEP_LABELS.map((label, i) => {
          const done = i < current;
          const active = i === current;
          const content = (
            <>
              <span className={cn("block h-1.5 rounded-full transition-colors", done || active ? "bg-gold" : "bg-sand-200")} />
              <span className="mt-2 flex flex-col items-center gap-1 text-center sm:flex-row sm:justify-start sm:text-start">
                <span
                  className={cn(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-extrabold",
                    active ? "bg-ink text-sand-50" : done ? "bg-gold text-ink" : "bg-sand-200 text-ink-500",
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : toArabicNumber(i + 1)}
                </span>
                <span className={cn("text-xs font-bold sm:text-sm", active ? "text-ink" : "text-ink-500")}>{label}</span>
              </span>
            </>
          );
          return (
            <li key={label}>
              {done ? (
                <button type="button" onClick={() => onGo(i as StepIndex)} className="block w-full rounded-lg text-start" aria-label={`الرجوع إلى ${label}`}>
                  {content}
                </button>
              ) : (
                <div aria-current={active ? "step" : undefined}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
