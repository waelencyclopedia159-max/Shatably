import { Hammer } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

/** Branded placeholder for routes that are scheduled for a later phase. */
export function ComingSoon({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="tile-pattern rounded-[2rem] px-6 py-14 text-center ring-1 ring-sand-200 sm:px-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-sm font-bold text-sand-50">
            <Hammer className="h-4 w-4 text-gold-400" aria-hidden="true" />
            قيد التنفيذ
          </span>
          <h1 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-500">{description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
        </div>
      </Container>
    </section>
  );
}
