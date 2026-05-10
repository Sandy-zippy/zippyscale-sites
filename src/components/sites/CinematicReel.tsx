"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { withBase } from "@/lib/with-base";

type Showcase = {
  slug: string;
  client: string;
  industry: string;
  outcome: string;
  url: string;
};

// Real ZippyScale-built landing pages currently live in production.
// Screenshots captured at 540x960 portrait, sit in /public/showcases/.
const showcases: Showcase[] = [
  {
    slug: "zippyscale-in",
    client: "ZippyScale India",
    industry: "Agency funnel",
    outcome: "₹40L+/yr saved per client",
    url: "https://zippyscale.in",
  },
  {
    slug: "nubuild",
    client: "NUBuild",
    industry: "Construction · Hyderabad",
    outcome: "₹25 Cr+ projects delivered",
    url: "https://nubuildco.netlify.app",
  },
  {
    slug: "pawme",
    client: "PawMe",
    industry: "D2C · Kickstarter",
    outcome: "Pre-launch VIP funnel live",
    url: "https://pawmebot.com",
  },
  {
    slug: "iyra",
    client: "Iyra · Ethames",
    industry: "Education · BBA / BCA",
    outcome: "480 seats sold pre-launch",
    url: "https://ethames.iyrahub.com",
  },
  {
    slug: "zippyscale-com",
    client: "ZippyScale.com",
    industry: "Brand site",
    outcome: "Production main site",
    url: "https://zippyscale.com",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export function CinematicReel() {
  return (
    <section
      id="cinematic-reel"
      className="relative w-full overflow-hidden bg-zippy-cream py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center font-heading text-5xl font-bold leading-[1.05] tracking-tight text-zippy-charcoal sm:text-6xl mb-4"
        >
          Five live pages. Click any of them.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center font-body text-lg text-zippy-charcoal/70 mb-16"
        >
          Real ZippyScale builds, all in production. Click any card to open the live site. Yours sits next to them once we ship.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {showcases.map((s) => (
            <motion.a
              key={s.slug}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              className="group relative aspect-[9/16] overflow-hidden rounded-2xl bg-zippy-charcoal shadow-lg ring-1 ring-zippy-charcoal/10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
            >
              <Image
                src={withBase(`/showcases/${s.slug}.png`)}
                alt={`${s.client} live landing page screenshot, ${s.industry}, ${s.outcome}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                priority={false}
              />

              {/* Bottom scrim for label readability */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zippy-charcoal to-transparent"
              />

              {/* Top scrim for tag */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-zippy-charcoal/40 to-transparent"
              />

              {/* Outcome tag — top right */}
              <div className="absolute right-4 top-4 z-10">
                <span className="inline-flex items-center rounded-full bg-zippy-lime px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zippy-charcoal shadow-sm">
                  {s.outcome}
                </span>
              </div>

              {/* Client + industry — bottom left */}
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <h3 className="font-heading text-xl font-semibold text-zippy-cream drop-shadow-md">
                  {s.client}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zippy-cream/80">
                  {s.industry}
                </p>
              </div>

              {/* External-link icon — top left */}
              <div className="absolute left-4 top-4 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-zippy-cream/90 text-zippy-charcoal">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h5v5M19 5L10 14M19 14v5H5V5h5" />
                  </svg>
                </span>
              </div>
            </motion.a>
          ))}

          {/* "Yours next" CTA card — same dimensions, conversion-focused */}
          <motion.a
            href="#lead-form"
            variants={itemVariants}
            className="group relative flex aspect-[9/16] flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-zippy-charcoal/20 bg-zippy-cream p-6 text-center transition-all duration-500 hover:border-zippy-lime hover:bg-white hover:shadow-xl"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(213,235,75,0.12) 0%, transparent 60%)",
              }}
            />
            <span className="relative font-mono text-[11px] uppercase tracking-[0.25em] text-zippy-charcoal/60">
              Slot 6
            </span>
            <h3 className="relative mt-6 font-heading text-3xl font-semibold leading-tight text-zippy-charcoal">
              Yours, next.
            </h3>
            <p className="relative mt-3 font-body text-sm text-zippy-charcoal/70">
              Live in 7 days from payment. Sits in this gallery alongside the rest.
            </p>
            <span className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-zippy-lime px-5 py-2.5 font-heading text-sm font-semibold text-zippy-charcoal shadow-sm transition-transform duration-300 group-hover:scale-[1.04]">
              Request a call
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
