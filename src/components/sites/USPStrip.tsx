"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type USP = {
  title: string;
  description: string;
  icon: ReactNode;
};

const iconClass = "h-12 w-12 stroke-zippy-lime";
const iconProps = {
  fill: "none",
  viewBox: "0 0 48 48",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const usps: USP[] = [
  {
    title: "Fast enough to keep your ad spend warm",
    description:
      "Most agencies take 4–8 weeks. Yours goes live in 7 days (Sprint Page) or 14 (Quick Site). From payment, not from kickoff call.",
    icon: (
      <svg aria-hidden className={iconClass} {...iconProps}>
        {/* Lightning bolt */}
        <path d="M27 4 9 28h11l-3 16 18-24H24l3-16Z" />
      </svg>
    ),
  },
  {
    title: "Motion-first, not template-first",
    description:
      "We build with Higgsfield (cinematic reels), Jitter (kinetic type), and Framer Motion (interactions). Your visitors actually feel the brand.",
    icon: (
      <svg aria-hidden className={iconClass} {...iconProps}>
        {/* Film / reel */}
        <rect x="6" y="10" width="36" height="28" rx="3" />
        <path d="M6 18h36M6 30h36M14 10v28M34 10v28" />
        <circle cx="14" cy="14" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="14" cy="34" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="34" cy="14" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="34" cy="34" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Tracked from the first click",
    description:
      "GA4 + Meta Pixel + your CRM (GHL/HubSpot/Sheets) wired Day 1. Every form, every click, every rupee accounted for. No tracking holes, ever.",
    icon: (
      <svg aria-hidden className={iconClass} {...iconProps}>
        {/* Bar chart */}
        <path d="M6 40h36" />
        <rect x="10" y="26" width="6" height="12" rx="1" />
        <rect x="21" y="18" width="6" height="20" rx="1" />
        <rect x="32" y="10" width="6" height="28" rx="1" />
      </svg>
    ),
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.05,
    },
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

export function USPStrip() {
  return (
    <section
      id="usp"
      className="relative w-full overflow-hidden bg-zippy-charcoal py-20 text-zippy-cream"
    >
      {/* Soft lime glow bottom-right for premium depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(213,235,75,0.16) 0%, rgba(213,235,75,0.05) 45%, rgba(213,235,75,0) 70%)",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-3 sm:px-10"
      >
        {usps.map((usp) => (
          <motion.div
            key={usp.title}
            variants={itemVariants}
            className="flex flex-col items-start"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zippy-cream/5 ring-1 ring-zippy-cream/10">
              {usp.icon}
            </div>
            <h3 className="mt-6 font-heading text-2xl font-semibold tracking-tight text-zippy-cream">
              {usp.title}
            </h3>
            <p className="mt-2 font-body text-base leading-relaxed text-zippy-cream/70">
              {usp.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
