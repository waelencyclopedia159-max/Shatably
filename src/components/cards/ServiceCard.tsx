import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ServiceCategory } from "@/types";

export function ServiceCard({ service }: { service: ServiceCategory }) {
  const { icon: Icon, featured } = service;
  return (
    <Link
      href={`/professionals?service=${service.slug}`}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl p-5 ring-1 ring-sand-200 transition duration-300 hover:-translate-y-1 hover:shadow-lift",
        featured ? "tile-pattern col-span-2 row-span-2 min-h-[260px] p-7 sm:p-8" : "bg-white",
      )}
    >
      <span
        className={cn(
          "grid place-items-center rounded-2xl bg-ink text-gold-400 transition group-hover:bg-gold group-hover:text-ink",
          featured ? "h-16 w-16" : "h-12 w-12",
        )}
      >
        <Icon className={featured ? "h-8 w-8" : "h-6 w-6"} aria-hidden="true" />
      </span>
      <div className="mt-8">
        <h3 className={cn("font-extrabold", featured ? "text-2xl sm:text-3xl" : "text-lg")}>{service.title}</h3>
        <p className={cn("mt-1.5 text-ink-500", featured ? "max-w-xs text-base" : "text-sm")}>{service.blurb}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-gold-600">
          شوف الفنيين
          <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
