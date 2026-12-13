import { ServiceCard } from "@/components/cards/ServiceCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceCategories } from "@/data/services";

export function ServiceCategories() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="services-title"
          title="كل خدمات التشطيب"
          description="من التأسيس لحد آخر لمسة، اختار الخدمة اللي محتاجها."
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {serviceCategories.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
