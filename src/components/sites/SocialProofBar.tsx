"use client";

import { motion } from "framer-motion";

// Editorial typographic strip — NOT a hero-metric grid.
// Single line of credentials, separated by hairline dividers.
// Reads more like a magazine masthead than a SaaS stats bar.
const credentials = [
  { value: "20+", label: "Indian SMBs" },
  { value: "₹1.6 Cr", label: "saved" },
  { value: "8,000+", label: "hours killed" },
  { value: "100%", label: "on time" },
];

export function SocialProofBar() {
  return (
    <section
      aria-label="Track record"
      className="relative border-y border-zippy-charcoal/10 bg-zippy-cream-shade py-6"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 sm:gap-x-10">
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4 }}
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-zippy-charcoal/55"
        >
          On the record
        </motion.span>

        {credentials.map((c, i) => (
          <motion.span
            key={c.label}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
            className="flex items-baseline gap-2 font-body text-sm text-zippy-charcoal/85"
          >
            <span className="font-mono text-base font-semibold text-zippy-charcoal sm:text-lg">
              {c.value}
            </span>
            <span className="text-zippy-charcoal/65">{c.label}</span>
          </motion.span>
        ))}

        <motion.span
          initial={{ opacity: 0, x: 8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-zippy-lime-dark"
        >
          Live on lp.zippyscale.in
        </motion.span>
      </div>
    </section>
  );
}
