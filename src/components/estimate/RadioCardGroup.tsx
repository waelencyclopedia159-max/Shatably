import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type RadioOption<T extends string> = { value: T; title: string; description?: string; extra?: ReactNode };

type Props<T extends string> = {
  id: string;
  legend: string;
  name: string;
  value: T | null;
  options: RadioOption<T>[];
  onChange: (value: T) => void;
  error?: string;
  columns?: string;
};

/** Native radio inputs styled as cards, so keyboard and screen-reader behavior comes for free. */
export function RadioCardGroup<T extends string>({ id, legend, name, value, options, onChange, error, columns = "sm:grid-cols-3" }: Props<T>) {
  return (
    <fieldset
      id={id}
      tabIndex={-1}
      data-invalid={error ? "true" : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      className="min-w-0 rounded-2xl border-0 p-0"
    >
      <legend className="mb-2 font-bold">{legend}</legend>
      <div className={cn("grid gap-3", columns)}>
        {options.map((option) => (
          <label key={option.value} className="relative block cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <div className="h-full rounded-2xl border-2 border-sand-200 bg-white p-4 transition hover:border-sand-400 peer-checked:border-gold peer-checked:bg-sand-50 peer-checked:shadow-[0_0_0_3px_rgba(184,137,58,.25)] peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
              <b className="block pe-8 text-lg">{option.title}</b>
              {option.description && <span className="mt-1 block text-sm text-ink-500">{option.description}</span>}
              {option.extra}
            </div>
            <span className="pointer-events-none absolute end-3 top-3 hidden h-6 w-6 place-items-center rounded-full bg-gold text-ink peer-checked:grid">
              <Check className="h-4 w-4" aria-hidden="true" />
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}
