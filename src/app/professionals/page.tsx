import type { Metadata } from "next";
import { ProfessionalCard } from "@/components/cards/ProfessionalCard";
import { RequestBanner } from "@/components/estimate/RequestBanner";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { professionals } from "@/data/professionals";
import { parseSearchParams } from "@/lib/estimate/query";

export const metadata: Metadata = { title: "الفنيين والمقاولين" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/**
 * Minimal directory. When the customer arrives from the calculator, professionals whose published
 * starting price (per m² x area) fits the budget come first, then everyone by rating.
 * Starting prices are indicative, never offers; real matching arrives with the recommendation engine.
 */
export default async function ProfessionalsPage({ searchParams }: Props) {
  const request = parseSearchParams(await searchParams);

  const list = professionals
    .map((pro) => ({
      pro,
      fits: request ? pro.pricePerM2From * request.input.areaM2 <= request.budget : false,
    }))
    .sort((a, b) => Number(b.fits) - Number(a.fits) || b.pro.rating - a.pro.rating);

  return (
    <section className="py-12 sm:py-16" aria-labelledby="all-pros">
      <Container>
        {request && <RequestBanner request={request} />}
        <SectionHeading
          id="all-pros"
          title={request ? "الصنايعية المناسبين لطلبك" : "الفنيين والمقاولين"}
          description={
            request
              ? "الترتيب بحسب سعر البداية المعلن لكل فني مقارنةً بميزانيتك. الأسعار استرشادية، والعرض الفعلي بيتحدد بعد المعاينة."
              : "كل الفنيين المتاحين دلوقتي. الفلاتر والترتيب جايين قريب."
          }
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map(({ pro, fits }) => (
            <ProfessionalCard key={pro.slug} pro={pro} badge={fits ? "سعر البداية داخل ميزانيتك" : undefined} />
          ))}
        </div>
      </Container>
    </section>
  );
}
