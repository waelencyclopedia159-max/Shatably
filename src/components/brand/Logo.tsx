import Link from "next/link";
import { cn } from "@/lib/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true" focusable="false">
      <rect width="36" height="36" rx="11" fill="#B8893A" />
      <path d="M8 18.5 18 9.5l10 9V28H8z" fill="none" stroke="#1E1D1B" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M14.5 28v-6.5h7V28" fill="none" stroke="#1E1D1B" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ variant = "dark", className }: { variant?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="شطبلي، الصفحة الرئيسية" className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-9 w-9" />
      <span className={cn("text-2xl font-extrabold leading-none", variant === "light" ? "text-sand-50" : "text-ink")}>
        شطبلي
      </span>
    </Link>
  );
}
