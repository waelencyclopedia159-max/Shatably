# شطبلي (Shatably)

Arabic-first RTL marketplace connecting apartment owners with finishing professionals in Egypt.
Delivered so far: the **homepage** and the **apartment info + budget calculator** (`/estimate`).

## Stack
Next.js (App Router) · React · TypeScript · Tailwind CSS · lucide-react · Cairo via `next/font`

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Structure
```
src/
  app/              routes: / , /estimate , /professionals , /professionals/[slug]
  config/pricing.ts ALL pricing numbers: rates per m² (labor / materials), condition scope, region multipliers
  lib/estimate/     pure logic: calculate, wizard (state + validation), parse, query, storage
  components/estimate/  EstimateWizard (client) + step components
  components/
    ui/             Button, Container, SectionHeading, Rating, ComingSoon
    brand/          Logo
    layout/         Navbar, MobileMenu (client island), Footer
    home/           Hero, HowItWorks, FeaturedProfessionals, ServiceCategories, Testimonials
    cards/          ProfessionalCard, ServiceCard, TestimonialCard
    art/            InteriorScene (hero), PortfolioThumb
  content/site.ts   nav, contact, socials (single source of truth)
  data/             professionals, services, testimonials (sample data)
  lib/              format (Arabic digits, EGP), cn
```

## Cost calculator
`/estimate` is a 4-step form: apartment info, finishing level, budget, summary.

```
part (labor | materials) = area x level rate x condition scope x region multiplier x room factor
range = likely x 0.9 ... likely x 1.15          (src/config/pricing.ts -> PRICING.range)
```
- Labor and materials are calculated and rounded separately, then added, so they always sum to the total.
- Budget status compares the budget with the range: below it = **limited**, inside it = **sufficient**, above it = **above range**.
- Every rate, multiplier, range factor, limit and rounding step lives in `src/config/pricing.ts`.
  **The numbers there are placeholders, not market data.** Replace them before launch.
- Estimates are always labelled preliminary and never presented as contractor offers.
- The draft is saved in `localStorage` and restored on return. The final button opens
  `/professionals?area=...&budget=...` (validated server-side); results are a simple starting-price fit, not the final recommendation engine.

## Before launch
- `src/content/site.ts`: replace the placeholder phone, WhatsApp, email and social handles.
- `src/data/*`: sample professionals, prices and testimonials are illustrative. Replace with real data / the API.
- Hero: `InteriorScene` is an illustration. To use a photo, add `public/images/hero-interior.jpg`
  and swap it in `Hero.tsx` with `next/image` (`fill`, `priority`, `className="object-cover"`).
- Set `NEXT_PUBLIC_SITE_URL` for correct Open Graph URLs.

## Next phases
Estimate wizard + budget engine (`/estimate`), professionals directory with filters, full profile and booking,
customer dashboard, then backend (NestJS + PostgreSQL) per the PRD.
