import type { Metadata } from "next";
import { Hero } from "@/components/sites/Hero";
import { SocialProofBar } from "@/components/sites/SocialProofBar";
import { CinematicReel } from "@/components/sites/CinematicReel";
import { PricingTiers } from "@/components/sites/PricingTiers";
import { USPStrip } from "@/components/sites/USPStrip";
import { CaseStudies } from "@/components/sites/CaseStudies";
import { ProcessStrip } from "@/components/sites/ProcessStrip";
import { StackFlex } from "@/components/sites/StackFlex";
import { BeforeAfter } from "@/components/sites/BeforeAfter";
import { LeadForm } from "@/components/sites/LeadForm";
import { FAQ } from "@/components/sites/FAQ";

export const metadata: Metadata = {
  title: "Landing Page & Website Design — ZippyScale",
  description:
    "Conversion-tracked landing pages in 7 days. Websites in 14. Pricing visible. No surprises. Built by ZippyScale.",
};

export default function Page() {
  return (
    <main>
      <Hero />
      <SocialProofBar />
      <CinematicReel />
      <PricingTiers />
      <USPStrip />
      <CaseStudies />
      <ProcessStrip />
      <StackFlex />
      <BeforeAfter />
      <LeadForm />
      <FAQ />
    </main>
  );
}
