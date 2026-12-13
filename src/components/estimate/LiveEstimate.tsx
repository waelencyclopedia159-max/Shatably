import { Calculator } from "lucide-react";
import { FINISHING_LEVELS, type FinishingLevelId } from "@/config/pricing";
import { formatEGP, formatEGPRange } from "@/lib/format";
import type { BudgetAssessment, EstimateResult } from "@/lib/estimate/types";
import { Disclaimer } from "./Disclaimer";
import { STATUS_META, pillTone } from "./BudgetStatusCard";
import { cn } from "@/lib/cn";

type Props = { estimate: EstimateResult | null; levelId: FinishingLevelId | null; assessment: BudgetAssessment | null };

/** Desktop side panel: the running estimate while the customer fills in the form. */
export function LiveEstimate({ estimate, levelId, assessment }: Props) {
  return (
    <aside aria-label="تقديرك المبدئي" className="hidden rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200 lg:sticky lg:top-24 lg:block">
      <h2 className="flex items-center gap-2 text-lg font-extrabold">
        <Calculator className="h-5 w-5 text-gold" aria-hidden="true" />
        تقديرك المبدئي
      </h2>
      {estimate && levelId ? (
        <div className="mt-4">
          <p className="text-sm text-ink-500">{FINISHING_LEVELS[levelId].label}</p>
          <p className="text-2xl font-extrabold">{formatEGPRange(estimate.total.low, estimate.total.high)}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-ink-500">المصنعية</dt>
              <dd className="font-bold">{formatEGP(estimate.labor.likely)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-ink-500">الخامات</dt>
              <dd className="font-bold">{formatEGP(estimate.materials.likely)}</dd>
            </div>
          </dl>
          {assessment && (
            <p className={cn("mt-4 rounded-full px-3 py-1 text-center text-sm font-bold", pillTone[assessment.status])}>
              {STATUS_META[assessment.status].title}
            </p>
          )}
        </div>
      ) : (
        <p className="mt-3 text-ink-500">كمّل بيانات الشقة واختار مستوى التشطيب، وهتظهر هنا التكلفة التقديرية.</p>
      )}
      <Disclaimer compact className="mt-5" />
    </aside>
  );
}
