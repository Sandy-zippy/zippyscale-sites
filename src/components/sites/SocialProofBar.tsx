"use client";

import { motion } from "framer-motion";

const proofPoints = [
  { stat: "20+", label: "Indian SMBs scaled" },
  { stat: "₹1.6 Cr+", label: "saved across clients" },
  { stat: "8,000+", label: "manual hours killed" },
  { stat: "100%", label: "on-time delivery" },
];

export function SocialProofBar() {
  return (
    <section
      aria-label="Social proof"
      className="border-y border-zippy-charcoal/10 bg-white py-8"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-zippy-charcoal/60"
        >
          Trusted by Indian SMBs running on ZippyScale
        </motion.p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-8">
          {proofPoints.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <div className="font-mono text-2xl font-bold text-[#B8CF2E] sm:text-3xl">
                {p.stat}
              </div>
              <div className="mt-1 font-body text-xs text-zippy-charcoal/70 sm:text-sm">
                {p.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
