import { AlertTriangle, CheckCircle2, TrendingUp, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatEGP } from "@/lib/format";
import type { BudgetAssessment, BudgetStatusId, Range } from "@/lib/estimate/types";

export const STATUS_META: Record<BudgetStatusId, { title: string; pill: string; icon: LucideIcon; tone: string }> = {
  limited: { title: "ميزانيتك محدودة", pill: "محدودة", icon: AlertTriangle, tone: "bg-amber-50 text-amber-950 ring-amber-300" },
  sufficient: { title: "ميزانيتك كافية", pill: "كافية", icon: CheckCircle2, tone: "bg-emerald-50 text-emerald-950 ring-emerald-300" },
  above: { title: "ميزانيتك أعلى من النطاق المتوقع", pill: "أعلى من النطاق", icon: TrendingUp, tone: "bg-sky-50 text-sky-950 ring-sky-300" },
};

export const pillTone: Record<BudgetStatusId, string> = {
  limited: "bg-amber-100 text-amber-900",
  sufficient: "bg-emerald-100 text-emerald-900",
  above: "bg-sky-100 text-sky-900",
};

export function describeAssessment(a: BudgetAssessment): string {
  if (a.status === "limited") {
    const base = `ميزانيتك أقل من أقل تكلفة متوقعة بحوالي ${formatEGP(a.toReachLow)}.`;
    return a.coverageOfLikely < 0.75
      ? `${base} ممكن تنزل مستوى التشطيب، أو تقلل نطاق الشغل، أو تزوّد الميزانية.`
      : `${base} فرق بسيط، وممكن تغطيه بتعديل الخامات أو تأجيل بند.`;
  }
  if (a.status === "above") {
    return `ميزانيتك أعلى من أعلى تكلفة متوقعة بحوالي ${formatEGP(a.aboveHigh)}، فتقدر ترفع مستوى الخامات أو تحتفظ بالفرق كاحتياطي.`;
  }
  if (a.position < 0.34) return "ميزانيتك داخل النطاق المتوقع لكن قريبة من حده الأدنى، فخلّي عندك احتياطي للمفاجآت.";
  if (a.position > 0.66) return "ميزانيتك داخل النطاق المتوقع وقريبة من حده الأعلى، يعني بتغطي الشغل براحة.";
  return "ميزانيتك في منتصف النطاق المتوقع، وده وضع مريح لتشطيب الشقة.";
}

function RangeGauge({ total, budget }: { total: Range; budget: number }) {
  const min = total.low * 0.6;
  const max = total.high * 1.4;
  const pct = (v: number) => Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100));
  return (
    <div className="mt-5">
      <div
        className="relative h-3 rounded-full bg-black/10"
        role="img"
        aria-label={`النطاق المتوقع من ${formatEGP(total.low)} إلى ${formatEGP(total.high)}، وميزانيتك ${formatEGP(budget)}`}
      >
        <div
          className="absolute inset-y-0 rounded-full bg-gold/70"
          style={{ insetInlineStart: `${pct(total.low)}%`, width: `${pct(total.high) - pct(total.low)}%` }}
        />
        <div
          className="absolute -top-1.5 h-6 w-1.5 translate-x-1/2 rounded bg-ink transition-all duration-500"
          style={{ insetInlineStart: `${pct(budget)}%` }}
        />
      </div>
      <p className="mt-2 flex justify-between text-xs font-semibold opacity-80">
        <span>النطاق المتوقع</span>
        <span>الشريط الأسود = ميزانيتك</span>
      </p>
    </div>
  );
}

export function BudgetStatusCard({ assessment, total }: { assessment: BudgetAssessment; total: Range }) {
  const meta = STATUS_META[assessment.status];
  const Icon = meta.icon;
  return (
    <section aria-live="polite" className={cn("rounded-3xl p-5 ring-1 sm:p-6", meta.tone)}>
      <h3 className="flex items-center gap-2 text-xl font-extrabold">
        <Icon className="h-6 w-6" aria-hidden="true" />
        {meta.title}
      </h3>
      <p className="mt-2">{describeAssessment(assessment)}</p>
      <RangeGauge total={total} budget={assessment.budget} />
    </section>
  );
}
