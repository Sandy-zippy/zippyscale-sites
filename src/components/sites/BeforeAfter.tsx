"use client";

// TODO: Replace SVG placeholders with real before/after screenshots when available

import { useCallback, useEffect, useRef, useState } from "react";

type Metric = {
  label: string;
  before: string;
  after: string;
};

const metrics: Metric[] = [
  { label: "LCP", before: "4.2s", after: "0.8s" },
  { label: "CLS", before: "0.31", after: "0.02" },
  { label: "INP", before: "380ms", after: "45ms" },
  { label: "Lighthouse", before: "38", after: "99" },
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
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zippy-lime">
            Real WordPress migration
          </p>
          <h2 className="mt-2 font-heading text-5xl text-zippy-charcoal sm:text-6xl">
            From slow WordPress to lightning Framer.
          </h2>
          <p className="mx-auto mt-4 mb-12 max-w-2xl font-body text-lg text-zippy-charcoal/70">
            Same client, same content. Page-speed score below tells the story.
          </p>
        </div>

        {/* Before/After Slider */}
        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative aspect-[16/9] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-zippy-charcoal/10 shadow-[0_24px_60px_-30px_rgba(42,42,53,0.35)]"
        >
          {/* AFTER (base layer, full width) */}
          <div className="absolute inset-0">
            <svg
              aria-hidden
              viewBox="0 0 1600 900"
              preserveAspectRatio="xMidYMid slice"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="bf-after-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFDF7" />
                  <stop offset="55%" stopColor="#F5F1DC" />
                  <stop offset="100%" stopColor="#D5EB4B" />
                </linearGradient>
                <linearGradient id="bf-after-glow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(213,235,75,0)" />
                  <stop offset="100%" stopColor="rgba(213,235,75,0.5)" />
                </linearGradient>
              </defs>
              <rect width="1600" height="900" fill="url(#bf-after-grad)" />
              <rect
                x="0"
                y="500"
                width="1600"
                height="400"
                fill="url(#bf-after-glow)"
              />
              {/* Faux browser chrome */}
              <rect
                x="80"
                y="80"
                width="1440"
                height="48"
                rx="10"
                fill="#2A2A35"
                opacity="0.08"
              />
              <circle cx="120" cy="104" r="8" fill="#2A2A35" opacity="0.4" />
              <circle cx="148" cy="104" r="8" fill="#2A2A35" opacity="0.4" />
              <circle cx="176" cy="104" r="8" fill="#2A2A35" opacity="0.4" />
              {/* Hero block placeholders */}
              <rect
                x="120"
                y="200"
                width="640"
                height="80"
                rx="14"
                fill="#2A2A35"
                opacity="0.85"
              />
              <rect
                x="120"
                y="300"
                width="480"
                height="36"
                rx="8"
                fill="#2A2A35"
                opacity="0.5"
              />
              <rect
                x="120"
                y="360"
                width="220"
                height="56"
                rx="14"
                fill="#D5EB4B"
              />
              <rect
                x="900"
                y="200"
                width="540"
                height="500"
                rx="20"
                fill="#2A2A35"
                opacity="0.85"
              />
              {/* Label */}
              <text
                x="120"
                y="800"
                fill="#2A2A35"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontSize="22"
                opacity="0.55"
              >
                AFTER · Framer rebuild
              </text>
              <text
                x="120"
                y="860"
                fill="#2A2A35"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontSize="56"
                fontWeight="700"
              >
                Loaded in 0.8s
              </text>
            </svg>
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
              <svg
                aria-hidden
                viewBox="0 0 1600 900"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient
                    id="bf-before-grad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#9A9AA3" />
                    <stop offset="100%" stopColor="#6E6E78" />
                  </linearGradient>
                </defs>
                <rect width="1600" height="900" fill="url(#bf-before-grad)" />
                {/* Faux browser chrome */}
                <rect
                  x="80"
                  y="80"
                  width="1440"
                  height="48"
                  rx="10"
                  fill="#2A2A35"
                  opacity="0.18"
                />
                <circle cx="120" cy="104" r="8" fill="#2A2A35" opacity="0.6" />
                <circle cx="148" cy="104" r="8" fill="#2A2A35" opacity="0.6" />
                <circle cx="176" cy="104" r="8" fill="#2A2A35" opacity="0.6" />
                {/* Cluttered/heavy WordPress-y blocks */}
                <rect
                  x="120"
                  y="200"
                  width="560"
                  height="60"
                  rx="4"
                  fill="#2A2A35"
                  opacity="0.55"
                />
                <rect
                  x="120"
                  y="280"
                  width="780"
                  height="22"
                  rx="3"
                  fill="#2A2A35"
                  opacity="0.35"
                />
                <rect
                  x="120"
                  y="312"
                  width="700"
                  height="22"
                  rx="3"
                  fill="#2A2A35"
                  opacity="0.35"
                />
                <rect
                  x="120"
                  y="344"
                  width="640"
                  height="22"
                  rx="3"
                  fill="#2A2A35"
                  opacity="0.35"
                />
                <rect
                  x="120"
                  y="400"
                  width="180"
                  height="44"
                  rx="4"
                  fill="#2A2A35"
                  opacity="0.6"
                />
                <rect
                  x="980"
                  y="200"
                  width="500"
                  height="380"
                  rx="6"
                  fill="#2A2A35"
                  opacity="0.45"
                />
                {/* Loading bar (visual cue for slow site) */}
                <rect
                  x="120"
                  y="640"
                  width="1360"
                  height="6"
                  rx="3"
                  fill="#2A2A35"
                  opacity="0.2"
                />
                <rect
                  x="120"
                  y="640"
                  width="540"
                  height="6"
                  rx="3"
                  fill="#FF8B5C"
                  opacity="0.85"
                />
                <text
                  x="120"
                  y="800"
                  fill="#FFFDF7"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                  fontSize="22"
                  opacity="0.7"
                >
                  BEFORE · Old WordPress site
                </text>
                <text
                  x="120"
                  y="860"
                  fill="#FFFDF7"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                  fontSize="56"
                  fontWeight="700"
                >
                  Loaded in 4.2s
                </text>
              </svg>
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
            Before
          </div>
          <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-zippy-lime px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zippy-charcoal">
            After
          </div>
        </div>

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
      </div>
    </section>
  );
}

function deltaLabel(m: Metric): string {
  // Simple visual delta — parse first numeric chunk from each.
  const parse = (v: string) => parseFloat(v.replace(/[^0-9.]/g, ""));
  const b = parse(m.before);
  const a = parse(m.after);
  if (!isFinite(b) || !isFinite(a) || b === 0) return "—";
  if (m.label === "Lighthouse") {
    return `+${Math.round(a - b)} pts`;
  }
  const ratio = b / a;
  if (ratio >= 1) return `${ratio.toFixed(1)}x faster`;
  return `${(a / b).toFixed(1)}x worse`;
}
