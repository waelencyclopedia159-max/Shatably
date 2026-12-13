import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "dark" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition duration-200 ease-out active:scale-[.98]";

const variants: Record<Variant, string> = {
  primary: "bg-gold text-ink shadow-[0_12px_26px_-12px_rgba(184,137,58,.9)] hover:-translate-y-0.5 hover:bg-gold-400",
  secondary: "bg-white text-ink ring-1 ring-inset ring-sand-300 hover:bg-sand-100",
  dark: "bg-ink text-sand-50 hover:bg-ink-800",
  ghost: "text-ink hover:bg-sand-100",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-base sm:text-lg",
};

export const buttonClasses = (variant: Variant = "primary", size: Size = "md", className?: string) =>
  cn(base, variants[variant], sizes[size], className);

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
};

/** Renders next/link for internal routes and a plain anchor for http, tel and mailto links. */
export function ButtonLink({ href, variant, size, className, children, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const opensTab = href.startsWith("http");
    return (
      <a href={href} className={classes} {...(opensTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
