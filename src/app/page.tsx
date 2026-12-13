import { FeaturedProfessionals } from "@/components/home/FeaturedProfessionals";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServiceCategories } from "@/components/home/ServiceCategories";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <FeaturedProfessionals />
      <ServiceCategories />
      <Testimonials />
    </>
  );
}
