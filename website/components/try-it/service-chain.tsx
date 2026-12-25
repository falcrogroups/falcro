"use client";

import { useState } from "react";
import { ArrowRight, Compass, Globe, LayoutDashboard, MapPin, Palette, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { RibbonMark } from "../ribbon-line";

/*
  Fluid bronze "line & balls" service handoff below #try:
  - 60fps zero-lag: static crisp SVG silk curve + one GPU-composited translate3d light sweep (zero stroke-dashoffset repaints,
    zero idle box-shadow bobbing). Every title is centered with the arrow positioned outside flex flow so labels align dead-on.
  - Desktop (lg+): graceful horizontal wave with alternating above/below labels.
  - Mobile/Tablet (< lg): vertical curved silk thread with crisp 54px thumb-friendly rows.
*/

export type ChainChoice = { id: string; name: string; note: string };

const ICONS: Record<string, LucideIcon> = {
  websites: Globe,
  apps: LayoutDashboard,
  ai: Sparkles,
  design: Palette,
  seo: MapPin,
  "not-sure": Compass,
};

const DESKTOP_NODES = [
  { x: 8.5, y: 39, side: "above" as const },
  { x: 25.1, y: 61, side: "below" as const },
  { x: 41.7, y: 37, side: "above" as const },
  { x: 58.3, y: 63, side: "below" as const },
  { x: 74.9, y: 39, side: "above" as const },
  { x: 91.5, y: 61, side: "below" as const },
];

const DESKTOP_WAVE_D = [
  "M 0 140",
  "C 42 140, 62 109.2, 102 109.2",
  "C 168 109.2, 234 170.8, 301.2 170.8",
  "C 368 170.8, 434 103.6, 500.4 103.6",
  "C 567 103.6, 633 176.4, 699.6 176.4",
  "C 766 176.4, 832 109.2, 898.8 109.2",
  "C 965 109.2, 1031 170.8, 1098 170.8",
  "C 1142 170.8, 1168 140, 1200 140",
].join(" ");

// Masked strictly to the 4px silk curve so zero rectangular band ever shows behind labels or cream ground
const DESKTOP_WAVE_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 280' preserveAspectRatio='none'><path d='${DESKTOP_WAVE_D}' fill='none' stroke='#000' stroke-width='5' stroke-linecap='round'/></svg>`,
)}")`;

const MOBILE_WAVE_D =
  "M 27 0 C 27 22, 23 40, 23 60 C 23 100, 31 125, 31 165 C 31 205, 23 230, 23 270 C 23 310, 31 335, 31 375 C 31 415, 23 440, 23 480 C 23 500, 27 510, 27 520";

export default function ServiceChain({
  choices,
  businessName,
  onChoose,
  className,
}: {
  choices: ChainChoice[];
  businessName?: string;
  onChoose: (id: string, byKeyboard: boolean) => void;
  className?: string;
}) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className={cn("relative mt-16 pt-12 pb-6 sm:mt-20 sm:pt-14 sm:pb-8", className)}>
      <RibbonMark line="a" className="top-0 -left-2.5 sm:-left-6 lg:left-1/2" />
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
        <span className="block size-2.5 rounded-full bg-champagne ring-[5px] ring-champagne/20" />
      </div>

      <div className="mx-auto max-w-[38rem] text-center">
        <div className="mb-3 flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          <span className="font-mono text-[0.68rem] font-medium tracking-[0.14em] text-champagne-ink uppercase">
            Falcro Groups · Next step
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        </div>
        <h3 className="text-[clamp(1.6rem,2.9vw,2.2rem)] leading-[1.12] tracking-[-0.028em] [overflow-wrap:anywhere] text-ink">
          What should we help {businessName ? <span className="text-gold-text">{businessName}</span> : "you"} with first?
        </h3>
        <p className="mx-auto mt-3 max-w-[44ch] text-[0.98rem] leading-relaxed text-ink-soft">
          Pick a starting point along the line — we will carry it straight into the quote form below.
        </p>
      </div>

      {/* DESKTOP (lg+): Horizontal bronze wave + 6 sculpted orbs (zero idle repaint cost) */}
      <div className="relative mt-10 hidden h-[280px] w-full lg:block">
        {/* Static crisp SVG curve — rendered once, never repainted per frame */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 280"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          <defs>
            <linearGradient id="try-chain-bronze" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d6c6a8" stopOpacity="0.35" />
              <stop offset="10%" stopColor="#c68b40" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#8a5f24" stopOpacity="0.92" />
              <stop offset="90%" stopColor="#c68b40" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#d6c6a8" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <path d={DESKTOP_WAVE_D} fill="none" stroke="#d6c6a8" strokeOpacity="0.34" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d={DESKTOP_WAVE_D} fill="none" stroke="url(#try-chain-bronze)" strokeWidth="1.8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* GPU-composited glint masked STRICTLY to the 4px curved wave path — zero box artifact behind text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            WebkitMaskImage: DESKTOP_WAVE_MASK,
            maskImage: DESKTOP_WAVE_MASK,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        >
          <div
            className="try-chain-beam h-full w-[22%]"
            style={{
              background: "linear-gradient(90deg, transparent 0%, #f6dca8 48%, #c68b40 62%, transparent 100%)",
            }}
          />
        </div>

        <ul className="relative size-full">
          {choices.map((choice, idx) => {
            const pos = DESKTOP_NODES[idx] ?? DESKTOP_NODES[0];
            const Icon = ICONS[choice.id] ?? Compass;
            const isHovered = hovered === choice.id;
            const isDimmed = hovered !== null && !isHovered;

            return (
              <li
                key={choice.id}
                className="absolute"
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHovered(choice.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(choice.id)}
                  onBlur={() => setHovered(null)}
                  onClick={(e) => onChoose(choice.id, e.detail === 0)}
                  className={cn(
                    "try-node-trigger group relative -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full outline-none transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-ink",
                    isDimmed && "opacity-70",
                  )}
                >
                  {/* Title mathematically dead-center above/below orb (ArrowRight sits outside layout flow) */}
                  <span
                    className={cn(
                      "pointer-events-none absolute left-1/2 w-[184px] -translate-x-1/2 text-center transition-transform duration-200 ease-out-quart",
                      pos.side === "above"
                        ? "bottom-[calc(100%+18px)] group-hover:-translate-y-0.5"
                        : "top-[calc(100%+18px)] group-hover:translate-y-0.5",
                    )}
                  >
                    <span className="relative inline-block font-display text-[0.95rem] leading-tight font-semibold text-ink">
                      {choice.name}
                      <ArrowRight
                        aria-hidden="true"
                        className="absolute top-1/2 -right-5 size-3.5 -translate-y-1/2 -translate-x-1 text-champagne-ink opacity-0 transition-[opacity,transform] duration-200 ease-out-quart group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                        strokeWidth={2.1}
                      />
                    </span>
                    <span className="mt-1 block text-[0.78rem] leading-snug text-slate">
                      {choice.note}
                    </span>
                  </span>

                  {/* Sculpted bronze-and-ivory orb locked directly onto the silk wave */}
                  <span className="relative block size-[60px]">
                    <span
                      aria-hidden="true"
                      className="try-node-ring absolute inset-0 rounded-full border border-champagne"
                    />
                    <span className="try-node-orb relative grid size-full place-items-center rounded-full border border-champagne/85 text-champagne-ink">
                      <Icon className="size-[22px]" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-1 -right-1 grid size-5 place-items-center rounded-full border border-line-strong bg-raised font-mono text-[0.6rem] font-medium text-ink-soft tabular shadow-[0_1px_2px_rgb(22_24_27/0.08)]"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* MOBILE / TABLET (< lg): Vertical silk thread + crisp 54px orb-and-label rows */}
      <div className="relative mx-auto mt-9 max-w-[30rem] lg:hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 54 520"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-y-2 left-0 h-[calc(100%-16px)] w-[54px]"
        >
          <path d={MOBILE_WAVE_D} fill="none" stroke="#d6c6a8" strokeOpacity="0.4" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d={MOBILE_WAVE_D} fill="none" stroke="#c68b40" strokeOpacity="0.82" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        <ul className="relative space-y-3.5">
          {choices.map((choice, idx) => {
            const Icon = ICONS[choice.id] ?? Compass;
            return (
              <li key={choice.id}>
                <button
                  type="button"
                  onClick={(e) => onChoose(choice.id, e.detail === 0)}
                  className="try-node-trigger group flex min-h-[64px] w-full cursor-pointer items-center gap-4 rounded-[10px] py-1.5 pr-3 text-left outline-none transition-[background-color] duration-200 hover:bg-surface/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span className="relative block size-[54px] shrink-0">
                    <span aria-hidden="true" className="try-node-ring absolute inset-0 rounded-full border border-champagne" />
                    <span className="try-node-orb relative grid size-full place-items-center rounded-full border border-champagne/85 text-champagne-ink">
                      <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-0.5 -right-0.5 grid size-[18px] place-items-center rounded-full border border-line-strong bg-raised font-mono text-[0.58rem] font-medium text-ink-soft tabular"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1 border-b border-line/80 pb-3">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-display text-[0.98rem] leading-snug font-semibold text-ink">
                        {choice.name}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-champagne-ink transition-transform duration-200 ease-out-quart group-hover:translate-x-1"
                        strokeWidth={1.85}
                      />
                    </span>
                    <span className="mt-0.5 block text-[0.83rem] leading-snug text-slate">
                      {choice.note}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mx-auto mt-8 flex max-w-[30rem] items-center justify-center gap-3 text-center">
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <p className="text-[0.84rem] text-slate">
          Scope, timeline and cost in writing before work begins.
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
    </div>
  );
}
