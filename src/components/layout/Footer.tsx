import Link from "next/link";
import { Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content/site";
import { serviceCategories } from "@/data/services";

const socialIcons = { facebook: Facebook, instagram: Instagram, youtube: Youtube } as const;
const linkClass = "text-sand-300 transition hover:text-gold-400";

export function Footer() {
  const { contact, socials, nav } = siteConfig;
  return (
    <footer id="contact" className="scroll-mt-16 bg-ink text-sand-100">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sand-300">
            منصة مصرية بتوصّلك بأحسن فنيين ومقاولين التشطيب، بسعر واضح وعلى قد ميزانيتك.
          </p>
          <ul className="mt-6 flex gap-3" aria-label="حساباتنا على السوشيال ميديا">
            {socials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <li key={s.icon}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-xl bg-ink-800 text-sand-100 transition hover:bg-gold hover:text-ink"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold text-sand-50">روابط سريعة</h3>
          <ul className="space-y-2.5">
            {nav.slice(1, 5).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/estimate" className={linkClass}>
                احسب تكلفة شقتك
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold text-sand-50">خدمات التشطيب</h3>
          <ul className="space-y-2.5">
            {serviceCategories.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/professionals?service=${s.slug}`} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold text-sand-50">تواصل معنا</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <a href={contact.phoneHref} className={linkClass}>
                <bdi dir="ltr">{contact.phoneDisplay}</bdi>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MessageCircle className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
                راسلنا على واتساب
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <a href={`mailto:${contact.email}`} className={linkClass}>
                <bdi dir="ltr">{contact.email}</bdi>
              </a>
            </li>
            <li className="flex items-center gap-3 text-sand-300">
              <MapPin className="h-4 w-4 text-gold-400" aria-hidden="true" />
              {contact.address}
            </li>
            <li className="flex items-center gap-3 text-sand-300">
              <Clock className="h-4 w-4 text-gold-400" aria-hidden="true" />
              {contact.hours}
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-ink-700">
        <Container className="py-5 text-sm text-sand-400">
          © {new Date().getFullYear().toLocaleString("ar-EG", { useGrouping: false })} شطبلي. كل الحقوق محفوظة.
        </Container>
      </div>
    </footer>
  );
}
