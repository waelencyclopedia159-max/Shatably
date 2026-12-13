import Link from "next/link";
import { Pencil } from "lucide-react";
import { APARTMENT_CONDITIONS, FINISHING_LEVELS, getRegion } from "@/config/pricing";
import { cn } from "@/lib/cn";
import { formatEGP, formatEGPRange, toArabicNumber } from "@/lib/format";
import { assessBudget, calculateEstimate } from "@/lib/estimate/calculate";
import type { EstimateRequest } from "@/lib/estimate/query";
import { STATUS_META, pillTone } from "./BudgetStatusCard";
import { Disclaimer } from "./Disclaimer";

/** Recap of the customer's request shown above the professionals list (server component). */
export function RequestBanner({ request }: { request: EstimateRequest }) {
  const { input, budget } = request;
  const estimate = calculateEstimate(input);
  const assessment = assessBudget(budget, estimate.total);
  const facts = [
    `${toArabicNumber(input.areaM2)} م²`,
    getRegion(input.regionId)?.label ?? "",
    APARTMENT_CONDITIONS[input.condition].label,
    FINISHING_LEVELS[input.levelId].label,
    `ميزانية ${formatEGP(budget)}`,
  ];
  return (
    <section aria-label="ملخص طلبك" className="mb-8 rounded-3xl bg-ink p-5 text-sand-50 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm text-sand-300">الفنيين مرتّبين حسب طلبك</p>
          <p className="mt-1 text-xl font-extrabold sm:text-2xl">التكلفة التقديرية {formatEGPRange(estimate.total.low, estimate.total.high)}</p>
        </div>
        <Link
          href="/estimate"
          className="inline-flex items-center gap-2 rounded-xl bg-ink-800 px-4 py-2 text-sm font-bold transition hover:bg-gold hover:text-ink"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
          عدّل بياناتك
        </Link>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2 text-sm">
        {facts.map((f) => (
          <li key={f} className="rounded-full bg-ink-800 px-3 py-1 font-semibold">
            {f}
          </li>
        ))}
        <li className={cn("rounded-full px-3 py-1 font-bold", pillTone[assessment.status])}>{STATUS_META[assessment.status].title}</li>
      </ul>
      <Disclaimer compact className="mt-4 bg-ink-800 text-sand-300" />
    </section>
  );
}
