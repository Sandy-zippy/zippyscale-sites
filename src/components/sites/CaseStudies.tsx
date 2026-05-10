"use client";

import { motion, type Variants } from "framer-motion";

type Case = {
  metric: string;
  label: string;
  client: string;
  industry: string;
  summary: string;
};

const cases: Case[] = [
  {
    metric: "+340%",
    label: "leads in 60 days",
    client: "NUBuild",
    industry: "Construction",
    summary:
      "Rebuilt LP + ad creative + GHL pipeline. CPL dropped from ₹890 to ₹260.",
  },
  {
    metric: "480",
    label: "seats sold pre-launch",
    client: "Iyra / Ethames",
    industry: "Education",
    summary:
      "Conversion-tracked LP + Meta + Google Ads stack. Hit launch target in 21 days.",
  },
  {
    metric: "60%",
    label: "lower cost per lead",
    client: "Sunrise Drivers",
    industry: "Logistics",
    summary:
      "Ad creative refresh + LP rebuild. CPL ₹420 → ₹165.",
  },
  {
    metric: "2x",
    label: "form-to-call conversion",
    client: "Celestial",
    industry: "Real Estate",
    summary:
      "Form rewire + speed optimization. Same traffic, double bookings.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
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

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="relative w-full overflow-hidden bg-[#F8F6EE] py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center font-heading text-5xl font-bold tracking-tight text-zippy-charcoal sm:text-6xl mb-4"
        >
          Numbers we made happen.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center font-body text-lg text-zippy-charcoal/70 mb-16"
        >
          Real client results. Same playbook we&apos;ll run for you.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {cases.map((c) => (
            <motion.article
              key={c.client}
              variants={itemVariants}
              className="group flex flex-col rounded-2xl border-t-4 border-zippy-lime bg-white p-7 shadow-sm ring-1 ring-zippy-charcoal/5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div>
                <div className="font-heading text-5xl font-bold leading-none tracking-tight text-zippy-charcoal">
                  {c.metric}
                </div>
                <div className="mt-2 font-mono text-xs uppercase tracking-wider text-zippy-charcoal/60">
                  {c.label}
                </div>
              </div>

              <div className="my-5 h-px w-full bg-zippy-charcoal/10" />

              <div>
                <h3 className="font-heading text-lg font-semibold text-zippy-charcoal">
                  {c.client}
                </h3>
                <div className="mt-1 inline-block rounded-full bg-zippy-lime/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zippy-charcoal">
                  {c.industry}
                </div>
                <p className="mt-3 font-body text-sm leading-relaxed text-zippy-charcoal/70">
                  {c.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
