"use client";

import { motion, type Variants } from "framer-motion";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  return (
    <header
      id="hero"
      className="relative isolate min-h-screen w-full overflow-hidden bg-zippy-cream text-zippy-charcoal"
    >
      {/* Floating gradient blob — top-right */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="pointer-events-none absolute -top-32 -right-32 h-[42rem] w-[42rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(213,235,75,0.55) 0%, rgba(213,235,75,0.18) 45%, rgba(213,235,75,0) 70%)",
        }}
      >
        <motion.div
          className="h-full w-full"
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -15, 10, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Floating gradient blob — bottom-left */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.2, ease: "easeOut" }}
        className="pointer-events-none absolute -bottom-40 -left-40 h-[36rem] w-[36rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(42,42,53,0.18) 0%, rgba(42,42,53,0.06) 45%, rgba(42,42,53,0) 70%)",
        }}
      >
        <motion.div
          className="h-full w-full"
          animate={{
            x: [0, -25, 15, 0],
            y: [0, 20, -10, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Subtle grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #2A2A35 1px, transparent 1px), linear-gradient(to bottom, #2A2A35 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-24 text-center sm:px-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          {/* ICP callout — visitor self-identifies */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-zippy-charcoal/15 bg-zippy-cream px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-zippy-charcoal/75 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-zippy-lime" />
              For Indian SMBs running paid ads
            </span>
          </motion.div>

          {/* Headline — problem callout + solution promise (PAS) */}
          <motion.h1
            variants={item}
            className="mt-8 max-w-5xl font-heading text-[2.6rem] font-bold leading-[1.05] tracking-tight text-zippy-charcoal sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
          >
            Your landing page is{" "}
            <span className="relative inline-block">
              <span className="relative z-10">leaking ad spend.</span>
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-0 bottom-1 -z-0 h-3 origin-left rounded-sm bg-zippy-lime sm:bottom-2 sm:h-4 lg:h-5"
              />
            </span>
            <br className="hidden sm:block" /> We rebuild it in 7 days.
          </motion.h1>

          {/* Sub — concrete offer details */}
          <motion.p
            variants={item}
            className="mt-8 max-w-2xl font-body text-lg leading-relaxed text-zippy-charcoal/75 sm:text-xl"
          >
            <span className="font-mono font-semibold text-zippy-charcoal">Sprint Page ₹50K · 7 days.</span>{" "}
            <span className="font-mono font-semibold text-zippy-charcoal">Quick Site ₹1L · 14 days.</span>{" "}
            Conversion-tracked from Day 1. Built in-house at ZippyScale. Pricing visible, fixed timeline, audit on the call.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-12 flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#lead-form"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-zippy-lime px-8 py-4 font-heading text-base font-semibold text-zippy-charcoal shadow-sm ring-1 ring-zippy-charcoal/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-zippy-charcoal sm:text-lg"
            >
              See pricing &amp; request a call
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
            <a
              href="#case-studies"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-zippy-charcoal/20 bg-transparent px-8 py-4 font-heading text-base font-semibold text-zippy-charcoal transition-all duration-300 hover:border-zippy-charcoal hover:bg-zippy-charcoal/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-zippy-charcoal sm:text-lg"
            >
              View work
            </a>
          </motion.div>

          {/* Trust micro-line */}
          <motion.p
            variants={item}
            className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-zippy-charcoal/50"
          >
            7-day landing pages · 14-day websites · pricing on the page
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#cinematic-reel"
        aria-label="Scroll to next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-zippy-charcoal/50 transition-colors hover:text-zippy-charcoal"
      >
        <span>Scroll</span>
        <motion.span
          aria-hidden
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-6 w-6 items-center justify-center"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
            <path
              fillRule="evenodd"
              d="M10 3a.75.75 0 0 1 .75.75v10.638l3.96-4.158a.75.75 0 1 1 1.08 1.04l-5.25 5.5a.75.75 0 0 1-1.08 0l-5.25-5.5a.75.75 0 1 1 1.08-1.04l3.96 4.158V3.75A.75.75 0 0 1 10 3Z"
              clipRule="evenodd"
            />
          </svg>
        </motion.span>
      </motion.a>
    </header>
  );
}
