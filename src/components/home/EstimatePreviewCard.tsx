import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { FINISHING_LEVELS } from "@/config/pricing";
import { siteConfig } from "@/content/site";
import { assessBudget, calculateEstimate } from "@/lib/estimate/calculate";
import { formatEGP, formatEGPRange, toArabicNumber } from "@/lib/format";

/** Teaser of the calculator, computed with the real estimate engine. */
export function EstimatePreviewCard() {
  const { input, budget, areaLabel } = siteConfig.sampleEstimate;
  const { total } = calculateEstimate(input);
  const { coverageOfLikely } = assessBudget(budget, total);
  const coveragePct = Math.min(100, Math.round(coverageOfLikely * 100));
  return (
    <aside
      className="rise w-full max-w-sm justify-self-end rounded-[1.75rem] bg-white/90 p-6 shadow-lift ring-1 ring-sand-200 backdrop-blur"
      style={{ animationDelay: "320ms" }}
      aria-label="مثال على حساب التكلفة"
    >
      <p className="text-sm font-semibold text-ink-500">
        مثال: شقة {toArabicNumber(input.areaM2)} م² في {areaLabel}، {FINISHING_LEVELS[input.levelId].label}
      </p>
      <p className="mt-1 text-2xl font-extrabold">{formatEGPRange(total.low, total.high)}</p>
      <p className="text-sm text-ink-500">تكلفة تقديرية مبدئية</p>
      <div
        className="my-4 h-2.5 overflow-hidden rounded-full bg-sand-200"
        role="progressbar"
        aria-valuenow={coveragePct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="نسبة تغطية الميزانية للتكلفة المتوقعة"
      >
        <div className="h-full rounded-full bg-gradient-to-l from-gold to-gold-300" style={{ width: `${coveragePct}%` }} />
      </div>
      <p className="text-sm">
        ميزانية {formatEGP(budget)} بتغطي <b>{toArabicNumber(coveragePct)}٪</b> من التكلفة المتوقعة
      </p>
      <ButtonLink href="/estimate" variant="dark" size="sm" className="mt-4 w-full">
        جرّب بأرقام شقتك
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      </ButtonLink>
    </aside>
  );
}
