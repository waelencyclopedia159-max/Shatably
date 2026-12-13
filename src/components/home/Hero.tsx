import { ArrowLeft, Calculator, ShieldCheck, Users } from "lucide-react";
import { InteriorScene } from "@/components/art/InteriorScene";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EstimatePreviewCard } from "./EstimatePreviewCard";

const trust = [
  { icon: ShieldCheck, text: "فنيين موثّقين" },
  { icon: Calculator, text: "سعر واضح قبل ما تبدأ" },
  { icon: Users, text: "قارن من غير التزام" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      <InteriorScene className="absolute inset-0 -z-20 h-full w-full" />
      {/* Legibility veil: vertical on mobile, from the reading side (right) on desktop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sand-50/95 via-sand-50/80 to-sand-50/20 lg:bg-gradient-to-l lg:from-sand-50 lg:from-35% lg:via-sand-50/85 lg:via-55% lg:to-transparent" />

      <Container className="grid min-h-[640px] items-center gap-10 py-16 lg:min-h-[720px] lg:grid-cols-[1.15fr_.85fr] lg:py-24">
        <div className="max-w-xl">
          <h1 id="hero-title" className="rise text-[2.6rem] font-extrabold leading-[1.25] sm:text-6xl">
            شطب بيتك..
            <br />
            على قد ميزانيتك
          </h1>
          <svg className="rise mt-3 h-3 w-40" viewBox="0 0 160 12" aria-hidden="true" style={{ animationDelay: "80ms" }}>
            <path d="M3 7C32 1 64 11 98 5s46 3 59 0" stroke="#B8893A" strokeWidth="5" fill="none" strokeLinecap="round" />
          </svg>
          <p className="rise mt-6 max-w-md text-lg text-ink-500" style={{ animationDelay: "140ms" }}>
            قولّنا مساحة شقتك وميزانيتك، ونحسبلك التكلفة المتوقعة ونرشحلك أحسن الفنيين والمقاولين الموثّقين. قارن الأسعار
            والمدة والتقييمات وصور الشغل من مكان واحد.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "220ms" }}>
            <ButtonLink href="/estimate" size="lg">
              ابدأ حساب تكلفة تشطيب شقتك
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/#professionals" variant="secondary" size="lg">
              شوف الفنيين
            </ButtonLink>
          </div>
          <ul className="rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink-500" style={{ animationDelay: "280ms" }}>
            {trust.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <EstimatePreviewCard />
      </Container>
    </section>
  );
}
