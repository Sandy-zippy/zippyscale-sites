"use client";

import { motion, type Variants } from "framer-motion";

type Tier = {
  name: string;
  priceLabel: string;
  priceCurrency?: string;
  priceSuffix?: string;
  headline: string;
  bullets: string[];
  cta: string;
  ctaHref: string;
  featured?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Sprint Page",
    priceCurrency: "₹",
    priceLabel: "50,000",
    headline: "One page that converts your cold ads. Live in 7 days.",
    bullets: [
      "1 conversion-built landing page",
      "Custom motion (Higgsfield + Framer Motion)",
      "GA4, Meta Pixel, GHL pre-wired",
      "Mobile-first by default",
      "1 revision round",
      "100% upfront, kicks off same day",
    ],
    cta: "Get my call",
    ctaHref: "#lead-form",
  },
  {
    name: "Quick Site",
    priceCurrency: "₹",
    priceLabel: "1,00,000",
    headline: "Full brand site you can run ads to. 14 days.",
    bullets: [
      "5–7 pages, mobile-first",
      "Same tracking + per-page conversion goals",
      "SEO clean (meta, schema, sitemap)",
      "WordPress migration included if needed",
      "2 revision rounds",
      "30 days bug-fix support after launch",
      "50/50 payment, 50% kicks off Day 1",
    ],
    cta: "Get my call",
    ctaHref: "#lead-form",
    featured: true,
  },
  {
    name: "Custom",
    priceLabel: "Price on call",
    headline: "Bigger than this. Quoted on the call.",
    bullets: [
      "Multi-page enterprise builds",
      "Custom integrations (Zoho, Salesforce, ERP)",
      "eCommerce + Shopify migrations",
      "Multi-language and multi-region",
      "App-like product UX, not just marketing",
    ],
    cta: "Get my call",
    ctaHref: "#lead-form",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

function CheckIcon({ inverted }: { inverted?: boolean }) {
  return (
    <span
      aria-hidden
      className={[
        "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
        inverted
          ? "bg-zippy-lime text-zippy-charcoal"
          : "bg-zippy-lime/90 text-zippy-charcoal",
      ].join(" ")}
    >
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
        <path
          fillRule="evenodd"
          d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.5 7.6a1 1 0 0 1-1.42.005l-3.5-3.5a1 1 0 1 1 1.414-1.414l2.79 2.79 6.796-6.889a1 1 0 0 1 1.414-.006Z"
          clipRule="evenodd"
        />
      </svg>
    </span>
  );
}

export function PricingTiers() {
  return (
    <section
      id="pricing"
      className="relative w-full bg-zippy-cream py-24 text-zippy-charcoal"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-zippy-charcoal/60">
            Pricing
          </span>
          <h2 className="mt-4 text-center font-heading text-5xl font-bold leading-[1.05] tracking-tight text-zippy-charcoal sm:text-6xl">
            Two prices on the page. One quote on the call.
          </h2>
          <p className="mx-auto mt-4 mb-16 max-w-2xl text-center font-body text-lg leading-relaxed text-zippy-charcoal/75">
            Most agencies hide pricing for a reason. Ours is here so we both find out in 30 seconds whether we&apos;re a fit. Pick the tier, get the call, advance on the spot, we start same day.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3"
        >
          {tiers.map((tier) => {
            const inverted = !!tier.featured;
            return (
              <motion.div
                key={tier.name}
                variants={cardVariants}
                className={[
                  "relative flex flex-col rounded-3xl p-8 sm:p-10 transition-shadow duration-300",
                  inverted
                    ? "bg-zippy-charcoal text-zippy-cream shadow-xl ring-1 ring-zippy-charcoal/20 lg:scale-105 lg:shadow-2xl"
                    : "bg-white text-zippy-charcoal shadow-sm ring-1 ring-zippy-charcoal/10 hover:shadow-md",
                ].join(" ")}
              >
                {inverted ? (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-zippy-lime px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zippy-charcoal shadow-sm ring-1 ring-zippy-charcoal/10">
                      <span className="h-1.5 w-1.5 rounded-full bg-zippy-charcoal" />
                      Most clients pick this
                    </span>
                  </div>
                ) : null}

                {/* Tier name */}
                <span
                  className={[
                    "font-mono text-sm uppercase tracking-wider",
                    inverted ? "text-zippy-lime" : "text-zippy-charcoal/60",
                  ].join(" ")}
                >
                  {tier.name}
                </span>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-1">
                  <span
                    className={[
                      "font-heading text-5xl font-bold tracking-tight",
                      inverted ? "text-zippy-cream" : "text-zippy-charcoal",
                    ].join(" ")}
                  >
                    {tier.priceCurrency
                      ? `${tier.priceCurrency}${tier.priceLabel}`
                      : tier.priceLabel}
                  </span>
                  {tier.priceSuffix ? (
                    <span
                      className={[
                        "font-body text-sm",
                        inverted
                          ? "text-zippy-cream/60"
                          : "text-zippy-charcoal/60",
                      ].join(" ")}
                    >
                      {tier.priceSuffix}
                    </span>
                  ) : null}
                </div>

                {/* Headline */}
                <p
                  className={[
                    "mt-3 font-body text-lg",
                    inverted
                      ? "text-zippy-cream/85"
                      : "text-zippy-charcoal/80",
                  ].join(" ")}
                >
                  {tier.headline}
                </p>

                {/* Divider */}
                <div
                  className={[
                    "my-8 h-px w-full",
                    inverted ? "bg-zippy-cream/15" : "bg-zippy-charcoal/10",
                  ].join(" ")}
                />

                {/* Bullets */}
                <ul className="flex flex-col gap-3">
                  {tier.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className={[
                        "flex items-start gap-3 font-body text-sm leading-relaxed",
                        inverted
                          ? "text-zippy-cream/85"
                          : "text-zippy-charcoal/85",
                      ].join(" ")}
                    >
                      <CheckIcon inverted={inverted} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="mt-10 pt-2">
                  <a
                    href={tier.ctaHref}
                    className={[
                      "group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-heading text-base font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2",
                      inverted
                        ? "bg-zippy-cream text-zippy-charcoal ring-1 ring-zippy-cream/20 hover:scale-[1.02] hover:bg-white focus-visible:ring-zippy-lime"
                        : "bg-zippy-lime text-zippy-charcoal ring-1 ring-zippy-charcoal/10 hover:scale-[1.02] hover:shadow-md focus-visible:ring-zippy-charcoal",
                    ].join(" ")}
                  >
                    {tier.cta}
                    <svg
                      aria-hidden
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-center font-mono text-xs uppercase tracking-[0.2em] text-zippy-charcoal/50"
        >
          GST extra · Indian businesses only · Payment via UPI / NEFT
        </motion.p>
      </div>
    </section>
  );
}
