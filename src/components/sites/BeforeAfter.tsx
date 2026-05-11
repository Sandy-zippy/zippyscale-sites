"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { withBase } from "@/lib/with-base";

type Metric = {
  label: string;
  before: string;
  after: string;
};

// Honest comparison of what's on the page in each state. We deliberately do
// not show Lighthouse here because the archived "Site Nearly Ready" Wix shell
// never reached production, and the Wayback Machine's own scripts contaminate
// any score we run against the snapshot.
const metrics: Metric[] = [
  { label: "State", before: "Placeholder", after: "Live brand site" },
  { label: "Nav items", before: "0", after: "5" },
  { label: "Hero asset", before: "Stock placeholder", after: "Original brand photography" },
  { label: "Primary CTA", before: "None", after: "Let's Talk" },
];

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, ratio));
    setPosition(clamped);
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      draggingRef.current = true;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      updateFromClientX(e.clientX);
    },
    [updateFromClientX],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      updateFromClientX(e.clientX);
    },
    [updateFromClientX],
  );

  const onPointerUp = useCallback(() => {
    draggingRef.current = false;
  }, []);

  // Keyboard support for slider handle
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (document.activeElement?.getAttribute("data-bf-handle") !== "true")
        return;
      if (e.key === "ArrowLeft") {
        setPosition((p) => Math.max(0, p - 4));
        e.preventDefault();
      } else if (e.key === "ArrowRight") {
        setPosition((p) => Math.min(100, p + 4));
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section id="before-after" className="bg-zippy-cream py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zippy-lime-dark">
            Riarh Group · 2022 Wix shell vs 2026 rebuild
          </p>
          <h2 className="mt-2 font-heading text-5xl text-zippy-charcoal sm:text-6xl">
            Same domain. Two companies.
          </h2>
          <p className="mx-auto mt-4 mb-12 max-w-2xl font-body text-lg text-zippy-charcoal/70">
            Drag the slider. On the left, the default Wix template a BC
            construction firm sat on for years. On the right, the precision
            Framer brand site we shipped.
          </p>
        </div>

        {/* Before/After Slider */}
        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-zippy-charcoal/10 bg-zippy-charcoal/5 shadow-[0_24px_60px_-30px_rgba(42,42,53,0.35)]"
        >
          {/* AFTER (base layer, full width) */}
          <div className="absolute inset-0">
            <img
              src={withBase("/showcases/after-riarh-group.jpg")}
              alt="Riarh Group current website on Framer"
              className="h-full w-full object-cover object-top"
              draggable={false}
            />
          </div>

          {/* BEFORE (clipped layer based on slider position) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${position}%` }}
          >
            <div
              className="absolute inset-0 h-full"
              style={{
                width: containerRef.current
                  ? `${containerRef.current.getBoundingClientRect().width}px`
                  : "100%",
              }}
            >
              <img
                src={withBase("/showcases/before-riarh-group.jpg")}
                alt="Riarh Group 2022 Wix template archived on Wayback Machine"
                className="h-full w-full object-cover object-top"
                draggable={false}
              />
            </div>
          </div>

          {/* Divider line + handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-zippy-cream/90 shadow-[0_0_0_1px_rgba(42,42,53,0.15)]"
            style={{ left: `${position}%`, transform: "translateX(-1px)" }}
          />
          <div
            role="slider"
            tabIndex={0}
            data-bf-handle="true"
            aria-label="Drag to compare before and after"
            aria-valuenow={Math.round(position)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="absolute top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-zippy-charcoal/15 bg-zippy-cream shadow-[0_8px_24px_-8px_rgba(42,42,53,0.45)] outline-none transition-transform focus-visible:ring-2 focus-visible:ring-zippy-lime active:scale-95"
            style={{ left: `${position}%` }}
          >
            <svg
              aria-hidden
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2A2A35"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 6 3 12l6 6" />
              <path d="m15 6 6 6-6 6" />
            </svg>
          </div>

          {/* Corner labels */}
          <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-zippy-charcoal/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zippy-cream">
            Before · 2022 Wix
          </div>
          <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-zippy-lime px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zippy-charcoal">
            After · 2026 Framer
          </div>
        </div>

        {/* Source line */}
        <p className="mt-4 text-center font-mono text-[11px] text-zippy-charcoal/45">
          Before snapshot: web.archive.org · 17 Feb 2022 · riarhgroup.com
        </p>

        {/* Metrics grid */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-zippy-charcoal/10 bg-zippy-cream">
          <div className="grid grid-cols-4 border-b border-zippy-charcoal/10 bg-zippy-charcoal/[0.03]">
            <div className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zippy-charcoal/50 sm:px-6">
              Metric
            </div>
            <div className="px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-zippy-charcoal/50 sm:px-6">
              Before
            </div>
            <div className="bg-zippy-lime/30 px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-zippy-charcoal sm:px-6">
              After
            </div>
            <div className="px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-zippy-charcoal/50 sm:px-6">
              Delta
            </div>
          </div>

          {metrics.map((m) => (
            <div
              key={m.label}
              className="grid grid-cols-4 border-b border-zippy-charcoal/5 last:border-b-0"
            >
              <div className="flex items-center px-4 py-5 font-heading text-base text-zippy-charcoal sm:px-6 sm:text-lg">
                {m.label}
              </div>
              <div className="flex items-center justify-center px-4 py-5 font-mono text-lg text-zippy-charcoal/60 line-through sm:px-6 sm:text-xl">
                {m.before}
              </div>
              <div className="flex items-center justify-center bg-zippy-lime/20 px-4 py-5 font-mono text-lg font-semibold text-zippy-charcoal sm:px-6 sm:text-xl">
                {m.after}
              </div>
              <div className="flex items-center justify-center px-4 py-5 font-mono text-sm text-zippy-charcoal/70 sm:px-6 sm:text-base">
                {deltaLabel(m)}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center font-mono text-[11px] text-zippy-charcoal/45">
          Counts observed on live site (May 2026) vs the archived Wayback
          snapshot. No performance metrics shown because the archived shell
          never reached production.
        </p>
      </div>
    </section>
  );
}

function deltaLabel(m: Metric): string {
  // Simple visual delta — parse first numeric chunk from each when both sides
  // are numeric, otherwise show a qualitative arrow.
  const parse = (v: string) => parseFloat(v.replace(/[^0-9.]/g, ""));
  const b = parse(m.before);
  const a = parse(m.after);
  if (isFinite(b) && isFinite(a) && b !== 0) {
    if (a > b) return `+${Math.round(a - b)}`;
    const ratio = b / a;
    if (ratio >= 1) return `${ratio.toFixed(1)}x lower`;
  }
  return "Shipped";
}
