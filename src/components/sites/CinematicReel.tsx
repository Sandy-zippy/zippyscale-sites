"use client";

import { motion, type Variants } from "framer-motion";
import { withBase } from "@/lib/with-base";

type Showcase = {
  slug: string;
  client: string;
  industry: string;
  outcome: string;
  url: string;
};

// Six real ZippyScale client landing pages from zippyscale.com/casestudies1.
// Videos are 8s autoplay-loops at 540x960, stored in /public/reels/{slug}.mp4.
const showcases: Showcase[] = [
  {
    slug: "scale-your-results",
    client: "Scale Your Results",
    industry: "SaaS · RealEstate Tech",
    outcome: "+523% demo bookings · 37x LTV:CAC",
    url: "https://kind-customers-853995.framer.app/",
  },
  {
    slug: "proximity-interior",
    client: "Proximity Interior Design",
    industry: "Interior Design",
    outcome: "+287% qualified consults · +42% project value",
    url: "https://foolish-changes-087127.framer.app/",
  },
  {
    slug: "metropointe-dental",
    client: "Metro Pointe Dental",
    industry: "Dental · Burnaby, Canada",
    outcome: "600K+ smiles · 30+ years heritage",
    url: "https://www.metropointedental.com/",
  },
  {
    slug: "riarh-group",
    client: "Riarh Group",
    industry: "Construction · BC + Arizona",
    outcome: "Repositioned price → premium",
    url: "https://www.riarhgroup.com/",
  },
  {
    slug: "saheb-singh-realtor",
    client: "Saheb Singh · Realtor",
    industry: "Real Estate · Canada",
    outcome: "Immigrant-focused brand build",
    url: "https://modern-priority-549487.framer.app/",
  },
  {
    slug: "world-of-celestial",
    client: "World of Celestial",
    industry: "Luxury Resort · Wellness",
    outcome: "Cinematic multi-audience LPs",
    url: "https://responsible-photos-942544.framer.app/",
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
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center font-mono text-xs uppercase tracking-[0.22em] text-zippy-lime-dark mb-4"
        >
          Real work · zippyscale.com/casestudies1
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center font-heading text-5xl font-bold leading-[1.05] tracking-tight text-zippy-charcoal sm:text-6xl mb-4"
        >
          Six live sites we shipped. All playing.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center font-body text-lg text-zippy-charcoal/75 mb-16"
        >
          Each card is a real client site running in production. Hover or tap to open the live URL.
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
              <video
                src={withBase(`/reels/${s.slug}.mp4`)}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${s.client} live landing page video preview`}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />

              {/* Bottom scrim for label readability */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-zippy-charcoal via-zippy-charcoal/80 to-transparent"
              />

              {/* Top scrim for outcome tag */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-zippy-charcoal/40 to-transparent"
              />

              {/* Outcome tag — top right, lime pill */}
              <div className="absolute right-4 top-4 z-10 max-w-[70%]">
                <span className="inline-flex items-center rounded-full bg-zippy-lime px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zippy-charcoal shadow-sm">
                  {s.outcome}
                </span>
              </div>

              {/* Client + industry — bottom left */}
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <h3 className="font-heading text-xl font-semibold leading-tight text-zippy-cream drop-shadow-md">
                  {s.client}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zippy-cream/80">
                  {s.industry}
                </p>
              </div>

              {/* Live indicator + external-link icon — top left */}
              <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
                <span className="flex h-6 items-center gap-1.5 rounded-full bg-zippy-charcoal/70 px-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-zippy-cream backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zippy-lime opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-zippy-lime" />
                  </span>
                  Live
                </span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zippy-cream/90 text-zippy-charcoal opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3 w-3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h5v5M19 5L10 14M19 14v5H5V5h5" />
                  </svg>
                </span>
              </div>
            </motion.a>
          ))}

          {/* "Yours next" CTA card — same dimensions */}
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
              Slot 7
            </span>
            <h3 className="relative mt-6 font-heading text-3xl font-semibold leading-tight text-zippy-charcoal">
              Yours, next.
            </h3>
            <p className="relative mt-3 font-body text-sm text-zippy-charcoal/75">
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
