"use client";

import { AnimatePresence, motion } from "motion/react";
import { Globe, MapPin, Navigation, Phone, Search } from "lucide-react";
import { initials, type Business } from "@/lib/demo";
import { useStill } from "@/lib/use-still";
import Spotlight from "../spotlight";
import { Motif } from "./business-art";
import { SampleNote, StageHead } from "./stage-head";
import { EASE } from "@/lib/motion";

/*
  Stage 1 ("Get discovered"): tied to Falcro's SEO & Design/Branding services.
  Reuses the exact matching studio architectural facade inside the Local Search thumbnail and Social Post cover
  so the business identity feels tangible and unmistakably unified across every touchpoint.
*/
export default function Found({ b, name }: { b: Business; name: string }) {
  const monogram = initials(name) || "S";
  const still = useStill();

  return (
    <article className="flex min-w-0 flex-col">
      <StageHead n={1} name="Get discovered" tag="SEO · Design & Branding">
        People nearby search. Your business is there, and looks the same everywhere they see it.
      </StageHead>

      <figure className="mt-4 flex min-w-0 flex-1 flex-col justify-between">
        <SampleNote tone="editorial">
          A local search, a visiting card and a social post. Not a real ranking: your position depends on your area and competition.
        </SampleNote>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={b.id}
            aria-hidden="true"
            initial={still ? false : { opacity: 0.35, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={still ? { duration: 0.01 } : { duration: 0.22, ease: EASE }}
            className="grid min-w-0 gap-5 lg:grid-cols-[1.12fr_1fr] lg:items-stretch"
          >
            {/* Architectural local search card with matching facade thumbnail (zero skeleton bars, zero fake ratings) */}
            <Spotlight className="flex min-w-0 flex-col justify-between rounded-[10px] border border-line-strong bg-raised p-4 shadow-[0_1px_2px_rgb(22_24_27/0.04),0_18px_36px_-22px_rgb(60_40_10/0.24)] sm:p-5">
              <div className="relative z-10 min-w-0">
                <div className="flex items-center justify-between gap-3 pb-3">
                  <span className="font-mono text-[0.68rem] tracking-[0.12em] text-champagne-ink uppercase">
                    Local Search Listing
                  </span>
                  <span className="size-1.5 rounded-full bg-champagne" />
                </div>

                <div className="flex min-w-0 items-center gap-2.5 rounded-[6px] border border-line-strong bg-bg/75 px-3.5 py-2.5">
                  <Search className="size-4 shrink-0 text-champagne-ink" strokeWidth={1.85} />
                  <span className="min-w-0 truncate text-[14px] text-ink">{b.search}</span>
                </div>

                <div className="mt-3.5 min-w-0 rounded-[6px] border border-line bg-surface/55 p-4">
                  <div className="flex items-start gap-3.5">
                    <div className="size-16 shrink-0 overflow-hidden rounded-[6px] border border-line-strong bg-[#efe5d4]">
                      <img
                        src={`/try-it/${b.id}-banner.webp`}
                        alt=""
                        width={960}
                        height={280}
                        loading="lazy"
                        decoding="async"
                        className="block size-full object-cover object-bottom"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[17px] leading-snug font-bold tracking-[-0.015em] [overflow-wrap:anywhere] text-ink">
                        {name}
                      </p>
                      <p className="mt-0.5 text-[13.5px] text-ink-soft">{b.kind}</p>
                      <p className="mt-1 text-[12.5px] leading-snug text-slate">{b.tagline}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3.5">
                    <span className="try-cta-bevel inline-flex items-center gap-1.5 rounded-[6px] bg-champagne px-3.5 py-1.5 text-[13px] font-medium text-ink">
                      <Phone className="size-3.5" strokeWidth={1.9} />
                      Call
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-line-strong bg-raised px-3.5 py-1.5 text-[13px] font-medium text-ink">
                      <Navigation className="size-3.5 text-champagne-ink" strokeWidth={1.85} />
                      Directions
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-line-strong bg-raised px-3.5 py-1.5 text-[13px] font-medium text-ink">
                      <Globe className="size-3.5 text-champagne-ink" strokeWidth={1.85} />
                      Website
                    </span>
                  </div>
                </div>
              </div>

              {/* Architectural local map-grid accent (honest, unlabelled geometry — zero fake addresses or rankings) */}
              <div className="try-map-grid relative z-10 mt-3.5 flex min-h-[108px] items-end justify-between overflow-hidden rounded-[6px] border border-line p-3">
                <svg
                  viewBox="0 0 420 108"
                  preserveAspectRatio="xMidYMid slice"
                  className="pointer-events-none absolute inset-0 size-full"
                >
                  <path d="M 0 68 L 130 58 L 265 78 L 420 48" fill="none" stroke="#c68b40" strokeOpacity="0.3" strokeWidth="2.2" />
                  <path d="M 210 0 L 194 108" fill="none" stroke="#8a5f24" strokeOpacity="0.2" strokeWidth="1.5" />
                  <path d="M 74 0 L 98 108" fill="none" stroke="#8a5f24" strokeOpacity="0.11" strokeWidth="1" />
                  <path d="M 326 0 L 308 108" fill="none" stroke="#8a5f24" strokeOpacity="0.11" strokeWidth="1" />
                  <circle cx="201" cy="54" r="24" fill="#c68b40" fillOpacity="0.14" stroke="#8a5f24" strokeOpacity="0.32" strokeWidth="0.9" />
                  <circle cx="201" cy="54" r="10" fill="#16181b" stroke="#e8bc76" strokeWidth="1.5" />
                  <circle cx="201" cy="54" r="3.2" fill="#e8bc76" />
                </svg>
                <span className="relative inline-flex items-center gap-1.5 rounded-[4px] border border-line-strong bg-raised/92 px-2 py-0.5 font-mono text-[0.65rem] tracking-[0.06em] text-slate uppercase">
                  <MapPin className="size-3 text-champagne-ink" strokeWidth={2} />
                  Illustrative local listing preview
                </span>
              </div>
            </Spotlight>

            {/* Foil-styled obsidian visiting card + visual-first social post */}
            <div className="flex min-w-0 flex-col justify-between gap-4">
              <div className="try-obsidian-surface try-foil-sheen relative min-w-0 rounded-[10px] border border-[#d8a254]/35 p-5 text-[#f7f1e6] shadow-[inset_0_1px_0_rgb(255_244_214/0.12),0_22px_44px_-22px_rgb(22_24_27/0.55)] transition-transform duration-300 ease-out-quart hover:-translate-y-0.5 sm:p-6">
                <span className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#d8a254]/50" />
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#d8a254]/50" />
                <span className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full border border-[#d8a254]/18" />
                <span className="pointer-events-none absolute right-6 bottom-5 opacity-[0.14]">
                  <Motif id={b.id} dark />
                </span>

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#d8a254]/65 bg-[#16181b]/80 font-display text-[13.5px] font-bold tracking-[0.04em] text-[#e8bc76]">
                    {monogram}
                  </span>
                  <span className="font-mono text-[0.68rem] tracking-[0.14em] text-[#e8bc76] uppercase">
                    Visiting card
                  </span>
                </div>
                <div className="relative z-10 mt-6 min-w-0 border-t border-[#e6dac4]/14 pt-4">
                  <p className="font-display text-[17.5px] leading-snug font-semibold tracking-[0.02em] [overflow-wrap:anywhere] text-[#f7f1e6]">
                    {name}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-snug text-[#d8cbb3]">{b.tagline}</p>
                </div>
              </div>

              <Spotlight className="flex min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-[10px] border border-line-strong bg-raised shadow-[0_1px_2px_rgb(22_24_27/0.04),0_16px_32px_-20px_rgb(60_40_10/0.22)]">
                <div className="relative z-10 flex min-w-0 items-center gap-2.5 px-4 py-3 sm:px-5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-champagne/50 bg-ink font-display text-[12px] font-bold text-[#e8bc76]">
                    {monogram}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-[14px] font-bold tracking-[-0.01em] text-ink">{name}</p>
                    <p className="font-mono text-[0.66rem] tracking-[0.08em] text-slate uppercase">Social post</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {["#16181b", "#c68b40", "#f3e6cf"].map((c) => (
                      <span
                        key={c}
                        className="size-3 rounded-[2px] border border-line-strong"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>

                {/* Dedicated full-bleed ground-floor facade crop — zero blank signboard, zero side margins */}
                <div className="relative aspect-[960/280] w-full overflow-hidden border-y border-line bg-[#efe5d4]">
                  <img
                    src={`/try-it/${b.id}-banner.webp`}
                    alt=""
                    width={960}
                    height={280}
                    loading="lazy"
                    decoding="async"
                    className="block size-full object-cover object-bottom"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 45%, rgb(22 24 27 / 0.1) 100%)",
                    }}
                  />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
                  <p className="min-w-0 flex-1 font-display text-[14.5px] leading-snug font-bold tracking-[-0.01em] text-ink">
                    {b.post}
                  </p>
                  <span className="shrink-0 font-mono text-[0.64rem] tracking-[0.08em] text-champagne-ink uppercase">
                    Matching look
                  </span>
                </div>
              </Spotlight>
            </div>
          </motion.div>
        </AnimatePresence>
      </figure>
    </article>
  );
}
