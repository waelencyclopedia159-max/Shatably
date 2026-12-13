import type { Metadata } from "next";
import { EstimateWizard } from "@/components/estimate/EstimateWizard";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "احسب تكلفة تشطيب شقتك",
  description: "أدخل بيانات شقتك وميزانيتك واعرف التكلفة التقديرية للتشطيب، مقسّمة بين المصنعية والخامات.",
};

export default function EstimatePage() {
  return (
    <section className="tile-pattern py-10 sm:py-14">
      <Container>
        <header className="mb-8 max-w-2xl">
          <h1 className="text-3xl font-extrabold sm:text-5xl">احسب تكلفة تشطيب شقتك</h1>
          <p className="mt-3 text-lg text-ink-500">
            أربع خطوات بسيطة، وتعرف التكلفة التقريبية وميزانيتك بتغطي إيه. بياناتك بتتحفظ على جهازك لحد ما تخلّص.
          </p>
        </header>
        <EstimateWizard />
      </Container>
    </section>
  );
}
