"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// GHL inbound webhook — falls back to placeholder in dev. Real URL set via NEXT_PUBLIC_GHL_LEAD_WEBHOOK.
const GHL_WEBHOOK =
  process.env.NEXT_PUBLIC_GHL_LEAD_WEBHOOK ||
  "https://services.leadconnectorhq.com/hooks/PLACEHOLDER";

// TODO: replace with Sandy's actual WhatsApp number once confirmed
const FALLBACK_WHATSAPP = "+91 98765 43210";

const INTENT_OPTIONS = [
  { value: "landing-page", label: "Landing Page (₹50K)" },
  { value: "website", label: "Website (₹1L)" },
  { value: "custom", label: "Custom" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

const SLOT_OPTIONS = [
  { value: "morning", label: "Morning · 9am–12pm" },
  { value: "afternoon", label: "Afternoon · 12pm–4pm" },
  { value: "evening", label: "Evening · 4pm–8pm" },
] as const;

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

type FbqTrack = (event: "track", action: string, params?: Record<string, unknown>) => void;

declare global {
  interface Window {
    fbq?: FbqTrack;
  }
}

function getUtmParams(): { utmSource: string; utmCampaign: string; utmContent: string } {
  if (typeof window === "undefined") {
    return { utmSource: "", utmCampaign: "", utmContent: "" };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get("utm_source") || "",
    utmCampaign: params.get("utm_campaign") || "",
    utmContent: params.get("utm_content") || "",
  };
}

export function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [intent, setIntent] = useState<string>("");
  const [slot, setSlot] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isValid = name.trim().length >= 2 && phone.trim().length >= 10 && intent !== "" && slot !== "";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValid || submitting) return;

    setSubmitting(true);
    setError(null);

    const utm = getUtmParams();
    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      intent,
      slot,
      utmSource: utm.utmSource,
      utmCampaign: utm.utmCampaign,
      utmContent: utm.utmContent,
      page: "lp.zippyscale.in",
    };

    try {
      const res = await fetch(GHL_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        // Webhook URL not configured yet — log for dev visibility, still show success in dev
        if (GHL_WEBHOOK.includes("PLACEHOLDER")) {
          // eslint-disable-next-line no-console
          console.warn("[LeadForm] GHL webhook not configured. Payload:", payload);
        } else {
          throw new Error(`Webhook returned ${res.status}`);
        }
      }

      // Fire Meta Pixel Lead event if available
      if (typeof window !== "undefined" && typeof window.fbq === "function") {
        window.fbq("track", "Lead", { content_name: intent });
      }

      setSubmitted(true);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("[LeadForm] submission failed:", err);
      setError(
        `Something glitched. Try again, or WhatsApp us at ${FALLBACK_WHATSAPP}.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="lead-form"
      className="relative isolate overflow-hidden bg-zippy-charcoal py-24 text-zippy-cream"
    >
      {/* Animated lime gradient blob */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="pointer-events-none absolute -top-40 left-1/2 h-[44rem] w-[44rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(213,235,75,0.28) 0%, rgba(213,235,75,0.10) 45%, rgba(213,235,75,0) 70%)",
        }}
      >
        <motion.div
          className="h-full w-full"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.08, 1],
          }}
          transition={{
            rotate: { duration: 60, repeat: Infinity, ease: "linear" },
            scale: { duration: 14, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      </motion.div>

      {/* Subtle grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFDF7 1px, transparent 1px), linear-gradient(to bottom, #FFFDF7 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl px-6 sm:px-10">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15%" }}
          className="flex flex-col items-center"
        >
          {/* Eyebrow */}
          <motion.span
            variants={item}
            className="font-mono text-xs uppercase tracking-[0.2em] text-zippy-lime"
          >
            Four fields. Real human on the call.
          </motion.span>

          {/* Heading */}
          <motion.h2
            variants={item}
            className="mt-2 text-center font-heading text-5xl font-bold leading-[1.05] tracking-tight text-zippy-cream sm:text-6xl"
          >
            Tell us what you need.{" "}
            <span className="text-zippy-cream/55">We call you back today.</span>
          </motion.h2>

          {/* Sub */}
          <motion.p
            variants={item}
            className="mx-auto mt-4 mb-12 max-w-xl text-center font-body text-lg leading-relaxed text-zippy-cream/75"
          >
            Sandy or Bhargav rings you in your chosen slot, audits your current page live on the call, and quotes the right tier. No proposal PDFs. No two-week back-and-forth.
          </motion.p>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                variants={container}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -8, transition: { duration: 0.3 } }}
                className="w-full"
                noValidate
              >
                {/* Name */}
                <motion.div variants={item} className="mb-6">
                  <Label
                    htmlFor="lead-name"
                    className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zippy-cream/60"
                  >
                    Your name
                  </Label>
                  <Input
                    id="lead-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    placeholder="Rajesh Kumar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-14 w-full rounded-xl border border-zippy-cream/20 bg-zippy-cream/10 px-4 font-body text-lg text-zippy-cream placeholder:text-zippy-cream/30 focus-visible:border-zippy-lime focus-visible:ring-2 focus-visible:ring-zippy-lime/40"
                  />
                </motion.div>

                {/* Phone */}
                <motion.div variants={item} className="mb-8">
                  <Label
                    htmlFor="lead-phone"
                    className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zippy-cream/60"
                  >
                    Phone number
                  </Label>
                  <Input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    pattern="^(\+91[\-\s]?)?[6-9]\d{9}$"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-14 w-full rounded-xl border border-zippy-cream/20 bg-zippy-cream/10 px-4 font-body text-lg text-zippy-cream placeholder:text-zippy-cream/30 focus-visible:border-zippy-lime focus-visible:ring-2 focus-visible:ring-zippy-lime/40"
                  />
                </motion.div>

                {/* Intent */}
                <motion.fieldset variants={item} className="mb-8">
                  <legend className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zippy-cream/60">
                    What you need
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {INTENT_OPTIONS.map((opt) => {
                      const selected = intent === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setIntent(opt.value)}
                          aria-pressed={selected}
                          className={[
                            "inline-flex items-center justify-center rounded-full px-5 py-3 min-h-11 font-body text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-zippy-lime/50 sm:text-base",
                            selected
                              ? "border border-zippy-lime bg-zippy-lime text-zippy-charcoal shadow-sm"
                              : "border border-zippy-cream/20 bg-transparent text-zippy-cream hover:border-zippy-cream/40 hover:bg-zippy-cream/5",
                          ].join(" ")}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </motion.fieldset>

                {/* Slot */}
                <motion.fieldset variants={item} className="mb-10">
                  <legend className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zippy-cream/60">
                    Best time to call
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {SLOT_OPTIONS.map((opt) => {
                      const selected = slot === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setSlot(opt.value)}
                          aria-pressed={selected}
                          className={[
                            "inline-flex items-center justify-center rounded-full px-5 py-3 min-h-11 font-body text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-zippy-lime/50 sm:text-base",
                            selected
                              ? "border border-zippy-lime bg-zippy-lime text-zippy-charcoal shadow-sm"
                              : "border border-zippy-cream/20 bg-transparent text-zippy-cream hover:border-zippy-cream/40 hover:bg-zippy-cream/5",
                          ].join(" ")}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </motion.fieldset>

                {/* Submit */}
                <motion.div variants={item}>
                  <button
                    type="submit"
                    disabled={!isValid || submitting}
                    className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-zippy-lime px-8 font-heading text-lg font-semibold text-zippy-charcoal shadow-sm ring-1 ring-zippy-charcoal/10 transition-all duration-300 hover:scale-[1.01] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-zippy-cream disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-sm"
                  >
                    {submitting ? "Sending…" : "Book my call →"}
                  </button>
                </motion.div>

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
                      role="alert"
                      className="mt-4 rounded-lg border border-zippy-lime/60 bg-zippy-lime/5 px-4 py-3 font-body text-sm text-zippy-cream"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Microcopy */}
                <motion.p
                  variants={item}
                  className="mt-6 text-center font-body text-xs text-zippy-cream/50"
                >
                  Your details go to ZippyScale only. We will not spam you. Promise.
                </motion.p>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 18,
                }}
                className="flex w-full flex-col items-center text-center"
              >
                {/* Animated checkmark */}
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 14,
                    delay: 0.1,
                  }}
                  className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-zippy-lime shadow-lg ring-4 ring-zippy-lime/20"
                >
                  <motion.svg
                    viewBox="0 0 52 52"
                    className="h-12 w-12 text-zippy-charcoal"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <motion.path
                      d="M14 27 L23 36 L39 17"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
                    />
                  </motion.svg>
                </motion.div>

                <h3 className="font-heading text-5xl font-bold tracking-tight text-zippy-cream sm:text-6xl">
                  Booked.
                </h3>
                <p className="mx-auto mt-4 max-w-lg font-body text-lg leading-relaxed text-zippy-cream/75">
                  Sandy or Bhargav calls you in your chosen slot today or tomorrow from a +91 ZippyScale number. We'll audit your page live on the call.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
