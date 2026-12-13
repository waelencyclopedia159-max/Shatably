import { cn } from "@/lib/cn";
import { FINISHING_LEVELS, type FinishingLevelId } from "@/config/pricing";
import { formatEGPRange } from "@/lib/format";
import type { LevelComparison as Row } from "@/lib/estimate/calculate";
import { STATUS_META, pillTone } from "./BudgetStatusCard";

type Props = { rows: Row[]; current: FinishingLevelId | null; best: FinishingLevelId | null; onSelect: (id: FinishingLevelId) => void };

/** Shows how the same budget fares at every level, and lets the customer switch level in one tap. */
export function LevelComparison({ rows, current, best, onSelect }: Props) {
  return (
    <section aria-labelledby="level-compare">
      <h3 id="level-compare" className="text-lg font-extrabold">
        ميزانيتك على كل مستوى
      </h3>
      <p className="mt-1 text-sm text-ink-500">
        {best ? `أعلى مستوى ميزانيتك بتوصله: ${FINISHING_LEVELS[best].label}.` : "ميزانيتك أقل من أقل تكلفة متوقعة حتى للتشطيب الاقتصادي."}
      </p>
      <ul className="mt-3 space-y-2">
        {rows.map(({ levelId, estimate, assessment }) => {
          const selected = levelId === current;
          return (
            <li key={levelId}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(levelId)}
                className={cn(
                  "flex w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border-2 px-4 py-3 text-start transition",
                  selected ? "border-gold bg-sand-50" : "border-sand-200 bg-white hover:border-sand-400",
                )}
              >
                <span className="font-bold">{FINISHING_LEVELS[levelId].label}</span>
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", pillTone[assessment.status])}>
                  {STATUS_META[assessment.status].pill}
                </span>
                <span className="ms-auto text-sm text-ink-500">{formatEGPRange(estimate.total.low, estimate.total.high)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
