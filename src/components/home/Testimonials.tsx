import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [featured, ...others] = testimonials;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="bg-sand-100 py-20 sm:py-24">
      <Container>
        <SectionHeading id="testimonials-title" title="الناس بتقول إيه؟" description="تجارب أصحاب شقق شطبوا مع فنيين من شطبلي." />
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TestimonialCard item={featured} />
          </div>
          <div className="grid gap-5">
            {others.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
