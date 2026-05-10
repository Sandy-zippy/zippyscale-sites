// TODO: Replace gradient placeholders with Higgsfield-generated reels in /public/reels/{slug}.mp4
"use client";

import { motion, type Variants } from "framer-motion";

type Reel = {
  slug: string;
  industry: string;
  outcome: string;
};

// Industry-anchored scenarios (no fake client metrics).
// Maps to the real case study registry at zippyscale.in/case-studies/
const reels: Reel[] = [
  { slug: "homeopathic-clinic-patient-flow", industry: "Healthcare", outcome: "No-shows 30% to under 15%" },
  { slug: "coaching-institute-admission-to-enrollment", industry: "Education", outcome: "5 counsellor WhatsApps to 1" },
  { slug: "auto-parts-distribution-order-automation", industry: "Manufacturing", outcome: "12 hrs/wk to zero on order entry" },
  { slug: "hvac-manufacturing-po-to-production-automation", industry: "Manufacturing", outcome: "Quote turn 2 days to 4 hrs" },
  { slug: "d2c-apparel-beauty-retention-automation", industry: "D2C", outcome: "Lead-to-touch 6 hrs to 5 min" },
  { slug: "hospitality-fnb-reservations-loyalty-stack", industry: "Hospitality", outcome: "Zomato recon 2 days to 90 min" },
];

// Per-reel gradient angle so each placeholder feels distinct.
const gradientFor = (index: number) => {
  const angles = [135, 165, 200, 235, 270, 310];
  const angle = angles[index % angles.length];
  return `linear-gradient(${angle}deg, #D5EB4B 0%, #2A2A35 75%)`;
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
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
          className="text-center font-heading text-5xl font-bold tracking-tight text-zippy-charcoal sm:text-6xl mb-4"
        >
          Six industries. One stack.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center font-body text-lg text-zippy-charcoal/70 mb-16"
        >
          The same productized playbook adapted to six Indian SMB realities. Same speed, same tracking, same delivery rhythm.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {reels.map((reel, index) => (
            <motion.div
              key={reel.slug}
              variants={itemVariants}
              className="group relative aspect-[9/16] overflow-hidden rounded-2xl shadow-lg ring-1 ring-zippy-charcoal/10 transition-transform duration-500 hover:scale-[1.02]"
            >
              {/*
                When real videos exist, swap the gradient div for:
                <video
                  autoPlay muted loop playsInline
                  src={withBase(`/reels/${reel.slug}.mp4`)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: gradientFor(index) }}
              />

              {/* Animated sheen for living-placeholder feel */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0.35 }}
                animate={{ opacity: [0.25, 0.55, 0.25] }}
                transition={{
                  duration: 6 + (index % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(255,253,247,0.18) 0%, rgba(255,253,247,0) 55%)",
                }}
              />

              {/* Top gradient scrim for tag readability */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-zippy-charcoal/30 to-transparent"
              />
              {/* Bottom gradient scrim for client-name readability */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-zippy-charcoal/70 to-transparent"
              />

              {/* Outcome tag — top right */}
              <div className="absolute right-4 top-4 z-10">
                <span className="inline-flex items-center rounded-full bg-zippy-lime px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zippy-charcoal shadow-sm">
                  {reel.outcome}
                </span>
              </div>

              {/* Industry name — bottom left */}
              <div className="absolute bottom-5 left-5 z-10">
                <h3 className="font-heading text-xl font-semibold text-zippy-cream drop-shadow-md">
                  {reel.industry}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
