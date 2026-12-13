"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { NavItem } from "@/types";

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  // Close on Escape and lock page scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const previous = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
        onClick={() => setOpen((v) => !v)}
        className="grid h-11 w-11 place-items-center rounded-xl ring-1 ring-inset ring-sand-300 transition hover:bg-sand-100"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-sand-50 px-5 pb-10 pt-4">
          <nav aria-label="القائمة">
            <ul className="divide-y divide-sand-200">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-lg font-bold"
                  >
                    {item.label}
                    <ArrowLeft className="h-4 w-4 text-gold" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink href="/estimate" size="lg" className="mt-6 w-full">
            ابدأ حساب تكلفة شقتك
          </ButtonLink>
        </div>
      )}
    </div>
  );
}
