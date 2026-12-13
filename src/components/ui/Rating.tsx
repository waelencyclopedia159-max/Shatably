import { Star } from "lucide-react";
import { formatRating, toArabicNumber } from "@/lib/format";

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`التقييم ${formatRating(value)} من ٥`}>
      <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
      <b className="text-sm">{formatRating(value)}</b>
      {count !== undefined && <span className="text-sm text-ink-500">({toArabicNumber(count)} تقييم)</span>}
    </div>
  );
}
