import type { ReactNode } from "react";

export const inputClasses = (invalid: boolean) =>
  `w-full rounded-xl border-2 bg-white px-4 py-3 text-lg transition placeholder:text-ink-500/50 ${
    invalid ? "border-red-500" : "border-sand-300 hover:border-sand-400"
  }`;

export const describedBy = (id: string, hint?: string, error?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

type Props = { id: string; label: string; hint?: string; error?: string; children: ReactNode };

/** Label + control + hint/error wrapper. The control must set aria-describedby via `describedBy`. */
export function Field({ id, label, hint, error, children }: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-bold">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-sm text-ink-500">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
