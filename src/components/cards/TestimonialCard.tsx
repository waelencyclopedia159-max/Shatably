import { Star } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Testimonial } from "@/types";

export function TestimonialCard({ item }: { item: Testimonial }) {
  const dark = item.featured;
  return (
    <figure
      className={cn(
        "flex h-full flex-col justify-between rounded-3xl p-7",
        dark ? "bg-ink p-8 text-sand-50 sm:p-10" : "bg-white ring-1 ring-sand-200",
      )}
    >
      <div>
        <div className="flex gap-0.5" aria-label={`تقييم ${item.rating} من ٥`}>
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
          ))}
        </div>
        <blockquote className={cn("mt-4 font-semibold leading-loose", dark ? "text-xl sm:text-2xl" : "text-lg")}>
          «{item.quote}»
        </blockquote>
      </div>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          className={cn(
            "grid h-11 w-11 shrink-0 place-items-center rounded-full font-extrabold",
            dark ? "bg-gold text-ink" : "bg-sand-200",
          )}
          aria-hidden="true"
        >
          {item.name.replace(/^(م\.|مدام|أستاذ)\s*/, "").charAt(0)}
        </span>
        <div>
          <b className="block">{item.name}</b>
          <span className={cn("text-sm", dark ? "text-sand-300" : "text-ink-500")}>
            {item.project}، {item.level}، {item.place}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
