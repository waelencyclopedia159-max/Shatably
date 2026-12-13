import { BadgeCheck, Clock, MapPin } from "lucide-react";
import { PortfolioThumb } from "@/components/art/PortfolioThumb";
import { ButtonLink } from "@/components/ui/Button";
import { Rating } from "@/components/ui/Rating";
import { kindLabels } from "@/data/professionals";
import { formatEGP, toArabicNumber } from "@/lib/format";
import type { Professional } from "@/types";

export function ProfessionalCard({ pro, badge }: { pro: Professional; badge?: string }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-blob bg-white shadow-card ring-1 ring-sand-200 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative grid grid-cols-3 gap-1.5 p-1.5">
        {badge && (
          <span className="absolute start-4 top-4 z-10 rounded-full bg-ink px-3 py-1 text-xs font-bold text-sand-50 shadow-card">{badge}</span>
        )}
        <div className="col-span-2 row-span-2 min-h-0 overflow-hidden rounded-[1.1rem]">
          <PortfolioThumb seed={pro.artSeed} className="block h-full w-full" />
        </div>
        {[1, 2].map((offset) => (
          <div key={offset} className="aspect-[4/3] overflow-hidden rounded-xl">
            <PortfolioThumb seed={pro.artSeed + offset} className="block h-full w-full" />
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-3">
        <div>
          <h3 className="flex items-center gap-1.5 text-xl font-extrabold">
            {pro.name}
            {pro.verified && <BadgeCheck className="h-5 w-5 shrink-0 text-gold" aria-label="موثّق" />}
          </h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-500">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {kindLabels[pro.kind]} في {pro.area}
          </p>
        </div>

        <Rating value={pro.rating} count={pro.reviews} />
        <p className="text-ink-500">{pro.summary}</p>

        <ul className="flex flex-wrap gap-1.5">
          {pro.services.map((s) => (
            <li key={s} className="rounded-full bg-sand-100 px-3 py-0.5 text-sm font-semibold">
              {s}
            </li>
          ))}
        </ul>

        <dl className="mt-1 grid grid-cols-2 gap-2 rounded-2xl bg-sand-100 p-3">
          <div>
            <dt className="text-xs text-ink-500">يبدأ من</dt>
            <dd className="font-extrabold">{formatEGP(pro.pricePerM2From)}/م²</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-xs text-ink-500">
              <Clock className="h-3 w-3" aria-hidden="true" />
              شقة ١٢٠ م²
            </dt>
            <dd className="font-extrabold">{toArabicNumber(pro.weeksFor120)} أسبوع</dd>
          </div>
        </dl>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
          <ButtonLink href={`/professionals/${pro.slug}`} variant="secondary" size="sm">
            عرض الملف
          </ButtonLink>
          <ButtonLink href={`/estimate?pro=${pro.slug}`} size="sm">
            احسب معاه
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
