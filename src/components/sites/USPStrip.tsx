"use client";

import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export function USPStrip() {
  return (
    <section
      id="usp"
      className="relative w-full overflow-hidden bg-zippy-charcoal py-24 text-zippy-cream"
    >
      {/* Lime radial glow — bottom-right, subtle */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-40 h-[32rem] w-[32rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(213,235,75,0.18) 0%, rgba(213,235,75,0.06) 45%, rgba(213,235,75,0) 70%)",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="relative mx-auto grid max-w-6xl grid-cols-1 gap-x-16 gap-y-14 px-6 sm:px-10 lg:grid-cols-12"
      >
        {/* Eyebrow + large editorial statement (spans 7 cols) */}
        <motion.div variants={itemVariants} className="lg:col-span-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-zippy-lime">
            Why this offer exists
          </span>
          <h2 className="mt-5 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-zippy-cream sm:text-5xl lg:text-6xl">
            Three things every other agency in this price band gets wrong.
            <br />
            <span className="text-zippy-cream/55">We fixed all three.</span>
          </h2>
        </motion.div>

        {/* Two stacked supporting USPs (span 5 cols, with hairline dividers, no boxes) */}
        <div className="flex flex-col gap-10 lg:col-span-5 lg:pt-2">
          <motion.div variants={itemVariants} className="border-l border-zippy-cream/15 pl-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-zippy-lime">01</span>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-zippy-cream">
                Speed others quote in months
              </h3>
            </div>
            <p className="mt-3 font-body text-base leading-relaxed text-zippy-cream/70">
              Sprint Page in 7 days. Quick Site in 14. From payment received, not from your kickoff call.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="border-l border-zippy-cream/15 pl-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-zippy-lime">02</span>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-zippy-cream">
                Motion others bolt on later
              </h3>
            </div>
            <p className="mt-3 font-body text-base leading-relaxed text-zippy-cream/70">
              Higgsfield cinematic reels, Jitter kinetic type, Framer Motion micro-interactions, baked into every page from Day 1.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="border-l border-zippy-cream/15 pl-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-zippy-lime">03</span>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-zippy-cream">
                Tracking others charge ₹3L extra to wire
              </h3>
            </div>
            <p className="mt-3 font-body text-base leading-relaxed text-zippy-cream/70">
              GA4, Meta Pixel, GHL, HubSpot. Every form, every click, every rupee. Wired in scope, no upsell.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
