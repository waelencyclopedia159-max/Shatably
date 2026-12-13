import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content/site";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-sand-50">
      <Container className="flex h-16 items-center gap-6">
        <Logo />
        <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-[15px] font-semibold text-ink-500 transition hover:bg-sand-100 hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <ButtonLink href="/estimate" size="sm" className="hidden sm:inline-flex">
            احسب تكلفتك
          </ButtonLink>
          <MobileMenu items={siteConfig.nav} />
        </div>
      </Container>
    </header>
  );
}
