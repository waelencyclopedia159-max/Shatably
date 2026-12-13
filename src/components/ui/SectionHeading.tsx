import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { id: string; title: string; description?: string; action?: ReactNode; className?: string };

export function SectionHeading({ id, title, description, action, className }: Props) {
  return (
    <div className={cn("mb-10 flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="max-w-xl">
        <h2 id={id} className="text-3xl font-extrabold leading-tight sm:text-4xl">
          {title}
        </h2>
        {description && <p className="mt-3 text-lg text-ink-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}
