"use client";

import { motion, type Variants } from "framer-motion";

const stack: string[] = [
  "Next.js · static export",
  "Tailwind v4",
  "Framer Motion",
  "Higgsfield · cinematic motion",
  "Jitter · kinetic typography",
  "21st-dev · UI components",
  "GitHub Pages · zero-cost hosting",
  "GA4 + Meta Pixel + GHL",
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

function Pill({ label }: { label: string }) {
  return (
    <span className="inline-flex flex-shrink-0 items-center whitespace-nowrap rounded-full border border-zippy-cream/20 bg-zippy-cream/5 px-5 py-2 font-mono text-sm text-zippy-cream">
      {label}
    </span>
  );
}

export function StackFlex() {
  return (
    <section
      id="stack"
      className="relative w-full overflow-hidden bg-zippy-charcoal py-20 text-zippy-cream"
    >
      {/* Subtle lime glow top-left for premium depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(213,235,75,0.14) 0%, rgba(213,235,75,0.04) 45%, rgba(213,235,75,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-xs uppercase tracking-widest text-zippy-lime"
        >
          Built in public
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 font-heading text-4xl font-bold tracking-tight text-zippy-cream sm:text-5xl"
        >
          This page was built with the same stack we&apos;ll use for yours.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-2xl font-body text-base leading-relaxed text-zippy-cream/70"
        >
          No black box. Same tools, same speed, same tracking. The site
          you&apos;re looking at right now is the proof.
        </motion.p>

        {/* Static wrapping grid on small screens — fades in stagger */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 flex flex-wrap gap-3 md:hidden"
        >
          {stack.map((tool) => (
            <motion.div key={tool} variants={itemVariants}>
              <Pill label={tool} />
            </motion.div>
          ))}
        </motion.div>

        {/* Desktop: infinite horizontal marquee, edge-faded */}
        <div className="relative mt-12 hidden md:block">
          {/* Edge fade masks */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-zippy-charcoal to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-zippy-charcoal to-transparent"
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 36,
                ease: "linear",
                repeat: Infinity,
              }}
              className="flex w-max gap-3"
            >
              {/* Two copies for seamless loop */}
              {[...stack, ...stack].map((tool, i) => (
                <Pill key={`${tool}-${i}`} label={tool} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
