# ZippyScale Sites — Landing Page Design Offer

## Register
**brand** — this LP IS the product. Marketing surface for the productized offer. Design quality directly converts paid Meta traffic.

## Product purpose
Sell a productized landing-page + website service to Indian SMBs (₹50L–₹5Cr annual revenue) who already run ads. Three SKUs visible on the page:
- Sprint Page · ₹50,000 · 7 calendar days · 100% upfront
- Quick Site · ₹1,00,000 · 14 calendar days · 50/50 payment
- Custom · price on call

Target: 10 closes / ₹10L gross in launch cycle. Break-even on first Quick Site sale.

## Users
- Indian SMB founders / marketing leads at companies running ₹50K–₹5L/month on paid ads
- Stuck with slow WordPress, no conversion tracking, freelancer disasters, or quoted-out by ₹3L+ retainer agencies
- Decision-makers, not committee buyers
- 28–55, English fluent, mobile-first browsers, used to WhatsApp + UPI for everything

## Brand
- **Name**: ZippyScale (production agency, sub-brand "Sites")
- **Voice**: Direct, no fluff, transparent. "Pricing visible. No surprises." Half the words. Hindi/Hinglish OK in copy where natural.
- **Colors** (locked, ZippyScale brand system):
  - Cream `#FFFDF7` — primary background
  - Charcoal `#2A2A35` — primary text + dark sections
  - Lime `#D5EB4B` — accent only, never large flat areas
  - Lime-dark `#B8CF2E` — eyebrow / inline accent text on cream
- **Typography**:
  - Space Grotesk 600/700 — headlines
  - Inter 400/500 — body
  - JetBrains Mono — stats, eyebrow labels, code-like accents
- **Color strategy**: Restrained — cream + charcoal alternation, lime accent ≤10% of any viewport. Lime appears on CTAs, eyebrow text, ribbons, check icons, and the featured Quick Site card only.

## Anti-references / banned aesthetics
- ❌ Generic SaaS cream + soft shadows. We ARE a cream LP but it has to feel premium-editorial, not template.
- ❌ Side-stripe borders on cards (no `border-l-4 lime` accents).
- ❌ Gradient text. Use weight/size/color contrast for emphasis.
- ❌ Hero-metric template (giant number + small label + supporting stats).
- ❌ Identical card grids of icon + heading + text repeated.
- ❌ Em dashes in copy (Sandy explicit rule). Use commas, colons, periods, or actual em-dashes only as visual separators in code (`—` for non-text decoration is OK).
- ❌ Glass / blur as default decoration.
- ❌ Stock photo aesthetic anywhere.
- ❌ Fake or fabricated client metrics. Real numbers from `ProofOfWork.tsx` only, or anonymized "scenario" framing.
- ❌ Tasha (former social media owner, fired Apr 28 2026), Saahil (off-team since Apr 25 2026 medical leave) — no team photos referencing them anywhere.

## Strategic principles
- **Show, don't tell.** The LP itself is the proof — every animation, every transition demonstrates the work clients receive.
- **Real over polished.** 5 actual screenshotted live LPs (zippyscale.com, zippyscale.in, NUBuild, PawMe, Iyra) > 6 abstract gradients.
- **Pricing first.** Three tiers visible above-fold or one scroll down. No "request a quote to see pricing."
- **Convert via call, not direct buy.** Indian SMBs won't drop ₹50K cold from an LP. Form → 15-min discovery → close on call by Sandy or Bhargav.
- **GitHub Pages only.** Static export, no Vercel, no Netlify. Per `feedback_github_pages_publishing.md`.
- **Use the skills, every time.** ui-ux-pro-max, ad-copy, landing-page, pre-ship-review, impeccable, emil-design-eng, design-taste-frontend, high-end-visual-design.

## Tone of voice anti-patterns
- "Trusted by industry leaders" — generic, no.
- "We help businesses..." — passive, no.
- "Best-in-class" / "world-class" / "cutting-edge" — empty, no.
- Em dashes between clauses.
- Apologetic "Disclaimer:" or hedging language.

## Funnel context
- **Channel**: Facebook ads only at launch. Pixel `961643772929674` already on zippyscale.in (inherited).
- **URL**: `lp.zippyscale.in` (subdomain, CNAME to `sandy-zippy.github.io`)
- **Form intake**: Direct POST to GHL inbound webhook (no API routes — static-only host)
- **Server glue**: n8n workflows for Razorpay → GHL + Meta CAPI Purchase events
- **CRM**: GHL pipeline `aTzYNdImLeTlbuaGyUEw`, new "Sites Lead" stages
