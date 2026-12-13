import { cn } from "@/lib/cn";
import { formatEGP, formatEGPRange } from "@/lib/format";
import type { EstimateResult, Range } from "@/lib/estimate/types";

function Part({ title, note, range, share, dot }: { title: string; note: string; range: Range; share: number; dot: string }) {
  return (
    <div className="rounded-2xl bg-ink-800 p-4">
      <dt className="flex items-center gap-2 font-bold">
        <span className={cn("h-3 w-3 rounded-full", dot)} aria-hidden="true" />
        {title}
        <span className="ms-auto text-sm font-semibold text-sand-300">{Math.round(share * 100).toLocaleString("ar-EG")}٪</span>
      </dt>
      <dd className="mt-2 text-lg font-extrabold">{formatEGPRange(range.low, range.high)}</dd>
      <dd className="mt-1 text-sm text-sand-300">{note}</dd>
    </div>
  );
}

/** Estimated range with the labor / materials split. */
export function CostBreakdown({ estimate }: { estimate: EstimateResult }) {
  const { total, labor, materials, perM2, laborShare, materialsShare } = estimate;
  return (
    <section aria-label="التكلفة التقديرية" className="rounded-3xl bg-ink p-5 text-sand-50 sm:p-6">
      <p className="text-sm text-sand-300">التكلفة التقديرية المبدئية</p>
      <p className="mt-1 text-2xl font-extrabold sm:text-4xl">{formatEGPRange(total.low, total.high)}</p>
      <p className="mt-1 text-sm text-sand-300">
        المتوقعة حوالي {formatEGP(total.likely)}، يعني {formatEGPRange(perM2.low, perM2.high)} للمتر
      </p>

      <div
        className="mt-5 flex h-3 overflow-hidden rounded-full bg-ink-700"
        role="img"
        aria-label={`المصنعية ${Math.round(laborShare * 100)} بالمية والخامات ${Math.round(materialsShare * 100)} بالمية`}
      >
        <div className="bg-sand-300" style={{ width: `${laborShare * 100}%` }} />
        <div className="bg-gold" style={{ width: `${materialsShare * 100}%` }} />
      </div>

      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        <Part title="المصنعية" dot="bg-sand-300" range={labor} share={laborShare} note="أجور الصنايعية والعمالة والإشراف" />
        <Part title="الخامات" dot="bg-gold" range={materials} share={materialsShare} note="سيراميك ودهانات وأدوات صحية وكهرباء وباقي التوريدات" />
      </dl>
    </section>
  );
}
