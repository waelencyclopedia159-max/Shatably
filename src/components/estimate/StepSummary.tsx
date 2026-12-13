import type { ReactNode } from "react";
import { ArrowLeft, Pencil } from "lucide-react";
import { APARTMENT_CONDITIONS, FINISHING_LEVELS, getRegion } from "@/config/pricing";
import { formatEGP, toArabicNumber } from "@/lib/format";
import { assessBudget } from "@/lib/estimate/calculate";
import type { EstimateInput, EstimateResult } from "@/lib/estimate/types";
import type { StepIndex } from "@/lib/estimate/wizard";
import { BudgetStatusCard } from "./BudgetStatusCard";
import { CostBreakdown } from "./CostBreakdown";
import { Disclaimer } from "./Disclaimer";

type Props = {
  input: EstimateInput;
  estimate: EstimateResult;
  budget: number;
  onEdit: (step: StepIndex) => void;
  onSubmit: () => void;
};

function Section({ title, step, onEdit, children }: { title: string; step: StepIndex; onEdit: (s: StepIndex) => void; children: ReactNode }) {
  return (
    <section className="rounded-2xl bg-sand-100 p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-lg font-extrabold">{title}</h3>
        <button
          type="button"
          onClick={() => onEdit(step)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-bold text-gold-600 transition hover:bg-white"
          aria-label={`تعديل ${title}`}
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          تعديل
        </button>
      </div>
      <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">{children}</dl>
    </section>
  );
}

const Item = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between gap-3 border-b border-dashed border-sand-300 py-1.5 last:border-0 sm:block sm:border-0 sm:py-0">
    <dt className="text-sm text-ink-500">{label}</dt>
    <dd className="font-bold">{value}</dd>
  </div>
);

export function StepSummary({ input, estimate, budget, onEdit, onSubmit }: Props) {
  const level = FINISHING_LEVELS[input.levelId];
  const condition = APARTMENT_CONDITIONS[input.condition];
  const region = getRegion(input.regionId);
  return (
    <div className="space-y-5">
      <Section title="بيانات الشقة" step={0} onEdit={onEdit}>
        <Item label="المساحة" value={`${toArabicNumber(input.areaM2)} م²`} />
        <Item label="الموقع" value={region?.label ?? ""} />
        <Item label="غرف النوم" value={toArabicNumber(input.bedrooms)} />
        <Item label="الحمامات" value={toArabicNumber(input.bathrooms)} />
        <Item label="الصالات والريسبشن" value={toArabicNumber(input.livingRooms)} />
        <Item label="حالة الشقة" value={condition.label} />
      </Section>

      <Section title="مستوى التشطيب" step={1} onEdit={onEdit}>
        <Item label="المستوى" value={level.label} />
      </Section>

      <Section title="الميزانية" step={2} onEdit={onEdit}>
        <Item label="ميزانيتك" value={formatEGP(budget)} />
      </Section>

      <CostBreakdown estimate={estimate} />
      <BudgetStatusCard assessment={assessBudget(budget, estimate.total)} total={estimate.total} />
      <Disclaimer />

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onSubmit}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gold px-7 py-3.5 text-lg font-bold text-ink shadow-[0_12px_26px_-12px_rgba(184,137,58,.9)] transition hover:-translate-y-0.5 hover:bg-gold-400 active:scale-[.98]"
        >
          اعرض الصنايعية المناسبين
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="text-sm text-ink-500">هنرتبلك الفنيين حسب ميزانيتك، والأسعار اللي هتشوفها استرشادية.</p>
      </div>
    </div>
  );
}
