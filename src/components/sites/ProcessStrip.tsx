"use client";

import { motion, type Variants } from "framer-motion";

type Step = {
  n: number;
  title: string;
  desc: string;
};

const steps: Step[] = [
  { n: 1, title: "You request a call", desc: "Phone, intent, time slot. 30 seconds." },
  { n: 2, title: "We call in your slot", desc: "Sandy or Bhargav. Today or tomorrow." },
  { n: 3, title: "Quote on the call", desc: "Sprint Page, Quick Site, or Custom." },
  { n: 4, title: "Pay advance", desc: "100% Sprint, 50% Site. UPI / Razorpay." },
  { n: 5, title: "Onboarding form", desc: "Auto-sent. Brand, content, access." },
  { n: 6, title: "Build sprint", desc: "7 days Sprint, 14 days Site." },
  { n: 7, title: "Launch + handoff", desc: "Live URL, Loom video, GA dashboard." },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const lineVariants: Variants = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 },
  },
};

const verticalLineVariants: Variants = {
  hidden: { scaleY: 0 },
  show: {
    scaleY: 1,
    transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 },
  },
};

export function ProcessStrip() {
  return (
    <section
      id="process"
      className="relative w-full overflow-hidden bg-zippy-cream py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center font-heading text-5xl font-bold tracking-tight text-zippy-charcoal sm:text-6xl mb-4"
        >
          Form to live URL in 7 days. 14 for full sites.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center font-body text-lg text-zippy-charcoal/75 mb-16"
        >
          One discovery call. One copy round. One design review. Live. Same rhythm every project. No proposal PDFs, no scope creep, no surprise invoices.
        </motion.p>

        {/* Desktop horizontal timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative hidden lg:block"
        >
          {/* Connecting line — sits behind nodes */}
          <div className="absolute top-6 left-0 right-0 px-[7%]">
            <motion.div
              variants={lineVariants}
              style={{ transformOrigin: "left center" }}
              className="h-px w-full bg-zippy-charcoal/20"
            />
          </div>

          <div className="relative flex items-start justify-between gap-4">
            {steps.map((step) => (
              <motion.div
                key={step.n}
                variants={itemVariants}
                className="flex flex-1 flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-zippy-charcoal font-mono text-lg text-zippy-cream ring-4 ring-zippy-cream">
                  {step.n}
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-zippy-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[140px] font-body text-sm leading-relaxed text-zippy-charcoal/60">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mobile vertical timeline */}
        <motion.ol
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative lg:hidden"
        >
          {/* Vertical connecting line */}
          <motion.div
            variants={verticalLineVariants}
            style={{ transformOrigin: "top center" }}
            className="absolute left-6 top-0 bottom-0 w-px bg-zippy-charcoal/20"
          />

          {steps.map((step) => (
            <motion.li
              key={step.n}
              variants={itemVariants}
              className="relative flex items-start gap-5 pb-10 last:pb-0"
            >
              <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-zippy-charcoal font-mono text-lg text-zippy-cream ring-4 ring-zippy-cream">
                {step.n}
              </div>
              <div className="pt-2">
                <h3 className="font-heading text-base font-semibold text-zippy-charcoal">
                  {step.title}
                </h3>
                <p className="mt-1 font-body text-sm leading-relaxed text-zippy-charcoal/60">
                  {step.desc}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
