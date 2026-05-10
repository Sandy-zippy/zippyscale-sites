# DESIGN.md — ZippyScale Sites LP

## Color tokens (Tailwind v4 `@theme inline` in `src/app/globals.css`)
```css
--color-zippy-cream: #FFFDF7;     /* primary background */
--color-zippy-charcoal: #2A2A35;  /* primary text + dark sections */
--color-zippy-lime: #D5EB4B;      /* accent only ≤10% per viewport */
```
Inline lime-dark `#B8CF2E` is used for eyebrow text on cream (better contrast than pure lime).

## Color strategy: Restrained
- Cream + charcoal alternation section-by-section.
- Lime accent ≤10%: CTAs, eyebrow text, ribbons, check icons, the featured Quick Site card.
- Never `#000` or `#fff`. Cream is the white substitute. Charcoal is the black substitute.

## Typography
- **Headlines**: Space Grotesk 700, `font-heading`, `text-5xl sm:text-6xl` for H2, `text-7xl lg:text-8xl` Hero.
- **Body**: Inter 400/500, `font-body`, 16px base / 18px lead.
- **Mono**: JetBrains Mono, `font-mono`, used for stats, eyebrow labels (uppercase, tracking-widest), code-feel accents.
- Hierarchy ratio ≥1.25 between scale steps.

## Spacing rhythm
- Section vertical padding: `py-20` (80px) for content sections, `py-24` (96px) for showcase + pricing.
- Container: `max-w-7xl mx-auto px-6 sm:px-10` for grids, `max-w-3xl` for FAQ + prose.
- Vary spacing — don't repeat identical padding everywhere.

## Motion (Framer Motion)
- All entrance animations: `initial={{ opacity: 0, y: 20 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, margin: "-50px" }}`, `transition={{ duration: 0.5–0.7, ease: [0.16, 1, 0.3, 1] }}` (custom ease-out cubic).
- No bounce, no elastic.
- Stagger children by 80–140ms.
- Don't animate width/height. Transform + opacity only.

## Composition
- Hero: cream background, full-viewport, animated lime gradient blob.
- SocialProofBar: white sliver between Hero + reel. 4 stats. Border-y for division.
- CinematicReel: cream, 3-col portrait card grid, real LP screenshots + 1 "Yours next" CTA card.
- PricingTiers: cream, 3-card grid with featured middle card (charcoal inversion + lime ribbon).
- USPStrip: charcoal section, 3-col grid with lime SVG icons.
- CaseStudies: cream, 10 industry-scenario cards in 3-col grid linking to zippyscale.in/case-studies/{slug}.
- ProcessStrip: cream, 7 numbered steps with connecting line.
- StackFlex: charcoal, marquee of stack tools.
- BeforeAfter: cream, drag-to-reveal slider + Core Web Vitals comparison table.
- LeadForm: charcoal, 3-field form (phone, intent pills, slot pills).
- FAQ: cream/off-cream, accordion.

## Components
- shadcn/ui base: Button, Input, Label, Accordion (already installed).
- Custom: SocialProofBar, CinematicReel grid, PricingTiers cards, BeforeAfter slider, LeadForm.
- Stack: Next.js 16 App Router (static export), Tailwind v4, shadcn, Framer Motion, Higgsfield (MCP for cinematic reels — pending), 21st-dev MCP.

## Forbidden patterns (project-specific)
- No side-stripe `border-l-4` accents.
- No gradient text.
- No glassmorphism as decoration.
- No fabricated client metrics.
- No team-photo references to fired/off-team members.
- No em dashes in user-facing copy.

## Performance targets
- Lighthouse ≥ 90 on every metric.
- LCP < 1.5s on 3G simulation.
- All images via `next/image` with `sizes` attribute.
- Static export → CDN-hosted on GitHub Pages.
