import { Info } from "lucide-react";
import { cn } from "@/lib/cn";

export function Disclaimer({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <aside className={cn("flex gap-3 rounded-2xl bg-sand-100 p-4 text-sm text-ink-500", className)} aria-label="تنبيه مهم">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
      {compact ? (
        <p>تقدير مبدئي مش عرض سعر من أي صنايعي أو مقاول، وممكن يتغير بعد المعاينة.</p>
      ) : (
        <p>
          <b className="text-ink">ده تقدير مبدئي مش عرض سعر.</b> الأرقام مبنية على أسعار استرشادية للمتر، ومش بتمثّل عرضًا فعليًا من أي
          صنايعي أو مقاول. التكلفة الحقيقية ممكن تتغير بعد المعاينة، وبحسب الخامات المختارة ونطاق الشغل وأسعار السوق وقت التنفيذ.
        </p>
      )}
    </aside>
  );
}
