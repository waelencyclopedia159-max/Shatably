import { CalendarCheck, Calculator, Home, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { toArabicNumber } from "@/lib/format";

const steps = [
  { icon: Home, title: "بيانات شقتك", text: "المساحة وعدد الغرف والمحافظة ومستوى التشطيب، في دقيقتين." },
  { icon: Calculator, title: "حدّد ميزانيتك", text: "تعرف التكلفة المتوقعة وميزانيتك بتغطي إيه بالظبط." },
  { icon: Users, title: "قارن واختار", text: "أسعار ومدد وتقييمات وصور شغل كل فني في مكان واحد." },
  { icon: CalendarCheck, title: "احجز وتابع", text: "معاينة مجانية، وبعدها تتابع كل مرحلة من حسابك." },
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="how-title"
          title="إزاي شطبلي بيشتغل؟"
          description="أربع خطوات من أول مساحة الشقة لحد ما تستلم مفاتيحها."
        />
        <ol className="relative grid gap-8 lg:grid-cols-4 lg:gap-6 lg:before:absolute lg:before:inset-x-16 lg:before:top-7 lg:before:border-t-2 lg:before:border-dashed lg:before:border-sand-300">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative flex gap-4 lg:block">
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-gold-400 shadow-card">
                <Icon className="h-6 w-6" aria-hidden="true" />
                <b className="absolute -end-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-gold text-xs text-ink">
                  {toArabicNumber(i + 1)}
                </b>
              </span>
              <div className="lg:mt-5">
                <h3 className="text-xl font-extrabold">{title}</h3>
                <p className="mt-1 text-ink-500">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
