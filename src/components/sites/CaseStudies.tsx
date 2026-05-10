"use client";

import { motion } from "framer-motion";

const aggregateStats = [
  { value: "₹1.6 Cr+", label: "saved across clients" },
  { value: "8,000+", label: "manual hours eliminated" },
  { value: "20+", label: "Indian businesses automated" },
  { value: "10x", label: "output without new hires" },
];

const cases = [
  {
    slug: "homeopathic-clinic-patient-flow",
    industry: "Healthcare",
    metric: "30% → <15%",
    metricLabel: "no-show rate",
    headline: "Stop being your clinic's receptionist.",
    sub: "Patient WhatsApp backlog gone. 25 hours back per week.",
  },
  {
    slug: "coaching-institute-admission-to-enrollment",
    industry: "Education",
    metric: "5 → 1",
    metricLabel: "counsellor WhatsApps unified",
    headline: "Stop losing leads in 5 counsellor WhatsApps.",
    sub: "Convert 30% more admissions in 28 days.",
  },
  {
    slug: "auto-parts-distribution-order-automation",
    industry: "Manufacturing",
    metric: "12 → 0 hrs/wk",
    metricLabel: "manual order entry",
    headline: "₹16K/month replaces ₹40K/month of WhatsApp order entry.",
    sub: "Dealer WhatsApp + Tally double-entry, killed.",
  },
  {
    slug: "hvac-manufacturing-po-to-production-automation",
    industry: "Manufacturing",
    metric: "2 days → 4 hrs",
    metricLabel: "quote turnaround",
    headline: "ERP NX cost ₹8L. Sales still ran on WhatsApp.",
    sub: "Sales head's 800 personal-phone chats, finally connected.",
  },
  {
    slug: "rice-mill-fmcg-production-distributor-automation",
    industry: "Manufacturing",
    metric: "3 → 1 day",
    metricLabel: "month-end close",
    headline: "The whiteboard stays. Everything else gets automated.",
    sub: "Plant + 40-distributor WhatsApp group, on autopilot.",
  },
  {
    slug: "pharma-distributor-field-orders",
    industry: "Pharma",
    metric: "5 → 1 day",
    metricLabel: "month-end without new ERP",
    headline: "MR field orders to GSTR-clean books in 28 days.",
    sub: "Voice notes parsed. SKU error 5–8% to near zero.",
  },
  {
    slug: "d2c-apparel-beauty-retention-automation",
    industry: "D2C",
    metric: "6 hrs → 5 min",
    metricLabel: "lead-to-first-touch",
    headline: "Bitespeed failed you. Here's the retention stack that doesn't.",
    sub: "Founder DMs offloaded. Cart recovery on autopilot.",
  },
  {
    slug: "professional-services-lead-to-cash",
    industry: "Services",
    metric: "7 → 1 day",
    metricLabel: "proposal turnaround",
    headline: "Proposal in a day. Pipeline visible Monday morning.",
    sub: "Senior partner unblocked. DSO drift, fixed.",
  },
  {
    slug: "hospitality-fnb-reservations-loyalty-stack",
    industry: "Hospitality",
    metric: "2 days → 90 min",
    metricLabel: "Zomato reconciliation",
    headline: "Stop losing Friday tables to Wednesday's missed Instagram DM.",
    sub: "IG, WhatsApp, Zomato, phone. One inbox.",
  },
  {
    slug: "corporate-travel-quotes-reconciliation",
    industry: "Travel",
    metric: "36 → 4 hrs",
    metricLabel: "quote turnaround",
    headline: "Quote in 4 hours. P&L on day 2, not day 8.",
    sub: "Two-agents-on-same-RFQ chaos, eliminated.",
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="bg-zippy-cream py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#B8CF2E] mb-4">
            Proof of work · last 6 months
          </p>
          <h2 className="font-heading text-5xl sm:text-6xl text-zippy-charcoal mb-6">
            Real numbers. Real Indian SMBs.
          </h2>
          <p className="font-body text-lg text-zippy-charcoal/70 max-w-2xl mx-auto">
            Same playbook for every build. Below is the aggregate from the last 6 months &mdash; and 10 industry-specific scenarios you can read end-to-end.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
          {aggregateStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-zippy-charcoal/10 rounded-2xl p-6 text-center shadow-sm hover:border-[#B8CF2E]/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="font-mono font-bold text-3xl md:text-4xl text-[#B8CF2E]">
                {s.value}
              </div>
              <p className="font-body text-sm text-zippy-charcoal/70 mt-3">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <p className="font-mono text-xs uppercase tracking-widest text-zippy-charcoal/50 text-center mb-8">
          10 industry scenarios · click to read the 4-week playbook
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cases.map((c, i) => (
            <motion.a
              key={c.slug}
              href={`https://zippyscale.in/case-studies/${c.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group bg-white border border-zippy-charcoal/10 rounded-2xl p-6 hover:border-zippy-lime hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#B8CF2E]">
                  {c.industry}
                </span>
                <svg className="w-4 h-4 text-zippy-charcoal/40 group-hover:text-zippy-charcoal transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
              <div className="font-mono font-bold text-2xl text-zippy-charcoal mb-1">
                {c.metric}
              </div>
              <div className="font-body text-xs text-zippy-charcoal/60 mb-4 uppercase tracking-wide">
                {c.metricLabel}
              </div>
              <h3 className="font-heading text-lg text-zippy-charcoal leading-snug mb-2">
                {c.headline}
              </h3>
              <p className="font-body text-sm text-zippy-charcoal/70 mt-auto">
                {c.sub}
              </p>
            </motion.a>
          ))}
        </div>

        <p className="text-center font-body text-xs text-zippy-charcoal/50 mt-10 max-w-2xl mx-auto">
          Scenarios are anchored to real Indian SMB ICPs we&apos;ve worked with. Outcome ranges reflect what&apos;s typical for the setup, not promised individual results.
        </p>
      </div>
    </section>
  );
}
