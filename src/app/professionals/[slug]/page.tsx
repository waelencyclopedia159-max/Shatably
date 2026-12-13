import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Rating } from "@/components/ui/Rating";
import { getProfessional, kindLabels, professionals } from "@/data/professionals";
import { formatEGP, toArabicNumber } from "@/lib/format";

type Params = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => professionals.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const pro = getProfessional((await params).slug);
  return { title: pro?.name ?? "الفنيين" };
}

// Basic profile; portfolio, detailed pricing and booking arrive with the profile phase.
export default async function ProfessionalPage({ params }: Params) {
  const pro = getProfessional((await params).slug);
  if (!pro) notFound();

  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gold text-3xl font-extrabold" aria-hidden="true">
            {pro.name.replace(/^ال/, "").charAt(0)}
          </span>
          <div>
            <h1 className="flex items-center gap-2 text-3xl font-extrabold">
              {pro.name}
              {pro.verified && <BadgeCheck className="h-6 w-6 text-gold" aria-label="موثّق" />}
            </h1>
            <p className="text-ink-500">
              {kindLabels[pro.kind]} في {pro.area}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <Rating value={pro.rating} count={pro.reviews} />
        </div>
        <p className="mt-5 text-lg">{pro.summary}</p>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["سنين الخبرة", toArabicNumber(pro.yearsExperience)],
            ["مشاريع منفّذة", toArabicNumber(pro.projectsDone)],
            ["يبدأ من", `${formatEGP(pro.pricePerM2From)}/م²`],
            ["شقة ١٢٠ م²", `${toArabicNumber(pro.weeksFor120)} أسبوع`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-sand-100 p-4">
              <dt className="text-xs text-ink-500">{label}</dt>
              <dd className="font-extrabold">{value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2">
          {pro.services.map((s) => (
            <li key={s} className="rounded-full bg-sand-100 px-4 py-1 font-semibold">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={`/estimate?pro=${pro.slug}`} size="lg">
            احسب تكلفة شقتك مع {pro.name}
          </ButtonLink>
          <ButtonLink href="/professionals" variant="secondary" size="lg">
            كل الفنيين
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
