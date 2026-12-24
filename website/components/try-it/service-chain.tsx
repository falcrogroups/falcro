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
  { x: 10, y: 39, side: "above" as const },
  { x: 26, y: 61, side: "below" as const },
  { x: 42, y: 37, side: "above" as const },
  { x: 58, y: 63, side: "below" as const },
  { x: 74, y: 39, side: "above" as const },
  { x: 90, y: 61, side: "below" as const },
];

const DESKTOP_WAVE_D = [
  "M 0 140",
  "C 48 140, 72 109.2, 120 109.2",
  "C 216 109.2, 216 170.8, 312 170.8",
  "C 408 170.8, 408 103.6, 504 103.6",
  "C 600 103.6, 600 176.4, 696 176.4",
  "C 792 176.4, 792 109.2, 888 109.2",
  "C 984 109.2, 984 170.8, 1080 170.8",
  "C 1128 170.8, 1152 140, 1200 140",
].join(" ");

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

      <div className="mx-auto max-w-[38rem] text-center">
        <div className="mb-3 flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          <span className="font-sans text-[0.74rem] font-medium tracking-[0.08em] text-champagne-ink uppercase">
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
      <div className="relative mt-10 hidden h-[310px] w-full lg:block">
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

        {/* GPU-composited soft light sweep traveling over the static cream ground (transform-only, ~0% CPU) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
            maskImage: "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
          }}
        >
          <div
            className="try-chain-beam h-full w-[28%]"
            style={{
              background: "linear-gradient(90deg, transparent 0%, rgb(232 188 118 / 0.14) 50%, transparent 100%)",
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
                  {/* Title dead-center above/below orb and part of the clickable/hoverable hit target */}
                  <span
                    className={cn(
                      "absolute left-1/2 w-[144px] -translate-x-1/2 text-center transition-transform duration-200 ease-out-quart motion-reduce:transform-none motion-reduce:transition-none xl:w-[178px]",
                      pos.side === "above"
                        ? "bottom-[calc(100%+18px)] group-hover:-translate-y-0.5"
                        : "top-[calc(100%+18px)] group-hover:translate-y-0.5",
                    )}
                  >
                    <span className="relative inline-block font-display text-[0.92rem] leading-tight font-semibold text-ink xl:text-[0.95rem]">
                      {choice.name}
                      <ArrowRight
                        aria-hidden="true"
                        className="absolute top-1/2 left-full ml-1 size-3.5 -translate-y-1/2 -translate-x-1 text-champagne-ink opacity-0 transition-[opacity,transform] duration-200 ease-out-quart group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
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
                    <span className="try-node-orb relative grid size-full place-items-center rounded-full border border-champagne/85 text-[#6b4717]">
                      <Icon className="size-[22px]" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-1 -right-1 grid size-[22px] place-items-center rounded-full border border-line-strong bg-raised font-mono text-[0.6875rem] font-medium text-ink-soft tabular shadow-[0_1px_2px_rgb(22_24_27/0.08)]"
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

      {/* MOBILE / TABLET (< lg): Crisp vertical bronze rail + 54px orb-and-label rows */}
      <div className="relative mx-auto mt-9 max-w-[30rem] lg:hidden">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-7 bottom-7 left-[26px] w-[2px] rounded-full bg-gradient-to-b from-champagne/25 via-champagne/85 to-champagne/25"
        />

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
                    <span className="try-node-orb relative grid size-full place-items-center rounded-full border border-champagne/85 text-[#6b4717]">
                      <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-1 -right-1 grid size-[21px] place-items-center rounded-full border border-line-strong bg-raised font-mono text-[0.6875rem] font-medium text-ink-soft tabular"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className={cn("min-w-0 flex-1 pb-3", idx < choices.length - 1 && "border-b border-line/80")}>
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-display text-[0.98rem] leading-snug font-semibold text-ink">
                        {choice.name}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-champagne-ink transition-transform duration-200 ease-out-quart group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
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
