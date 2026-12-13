import { ArrowLeft } from "lucide-react";
import { ProfessionalCard } from "@/components/cards/ProfessionalCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProfessionals } from "@/data/professionals";

export function FeaturedProfessionals() {
  return (
    <section id="professionals" aria-labelledby="pros-title" className="bg-sand-100 py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="pros-title"
          title="فنيين ومقاولين مميزين"
          description="موثّقين من شطبلي، ومتقيّمين من عملاء اشتغلوا معاهم فعلًا."
          action={
            <ButtonLink href="/professionals" variant="secondary" size="sm">
              شوف كل الفنيين
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          }
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProfessionals.map((pro) => (
            <ProfessionalCard key={pro.slug} pro={pro} />
          ))}
        </div>
      </Container>
    </section>
  );
}
