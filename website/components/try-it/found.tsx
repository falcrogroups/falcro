"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Globe, MapPin, Navigation, Phone, Search } from "lucide-react";
import { initials, type Business, type BusinessId } from "@/lib/demo";
import { useStill } from "@/lib/use-still";
import { Motif } from "./business-art";
import { SampleNote, StageHead } from "./stage-head";
import { EASE } from "@/lib/motion";

/*
  Stage 1 ("Get discovered"): tied to Falcro's SEO & Design/Branding services.
  - Local Search card: shows the full miniature architectural building silhouette + map grid (zero fake ratings).
  - Obsidian Visiting Card: crisp single matte-dark jewel accent with hover foil sheen.
  - Social Post: rendered as a real, live-personalized designed brand poster (monogram, kicker, headline, and CTA
    layered cleanly over each sector's editorial studio visual) — showing the actual graphic design Falcro delivers.
  Removed redundant nested Spotlight layers so scroll & hover stay 100% lag-free alongside the hero WebGL2 scene.
*/

const POST_META: Record<BusinessId, { tag: string; cta: string }> = {
  shop: { tag: "New collection", cta: "Order online" },
  clinic: { tag: "Hours update", cta: "Book a visit" },
  restaurant: { tag: "Tonight's special", cta: "Order now" },
  school: { tag: "Campus event", cta: "Reserve a visit" },
  factory: { tag: "Production open", cta: "Request quote" },
};

export default function Found({ b, name }: { b: Business; name: string }) {
  const monogram = initials(name) || "S";
  const still = useStill();
  const postMeta = POST_META[b.id];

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
            initial={still ? false : { opacity: 0.4, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? { opacity: 0 } : { opacity: 0, y: -3 }}
            transition={still ? { duration: 0.01 } : { duration: 0.2, ease: EASE }}
            className="grid min-w-0 gap-5 lg:grid-cols-[1.08fr_1fr] lg:items-stretch"
          >
            {/* Local search card (clean, zero nested Spotlight lag, full miniature building icon) */}
            <div className="flex min-w-0 flex-col justify-between rounded-[10px] border border-line-strong bg-raised p-4 shadow-[0_1px_2px_rgb(22_24_27/0.04),0_14px_28px_-20px_rgb(60_40_10/0.2)] sm:p-5">
              <div className="min-w-0">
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

                <div className="mt-3.5 min-w-0 rounded-[6px] border border-line bg-surface/50 p-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-line-strong bg-bg">
                      <img
                        src={`/try-it/${b.id}.webp`}
                        alt=""
                        width={1280}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="block size-full object-contain p-0.5"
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

              {/* Architectural local map-grid accent (honest, unlabelled geometry) */}
              <div className="try-map-grid relative mt-3.5 flex min-h-[104px] items-end justify-between overflow-hidden rounded-[6px] border border-line p-3">
                <svg
                  viewBox="0 0 420 104"
                  preserveAspectRatio="xMidYMid slice"
                  className="pointer-events-none absolute inset-0 size-full"
                >
                  <path d="M 0 66 L 130 56 L 265 76 L 420 46" fill="none" stroke="#c68b40" strokeOpacity="0.3" strokeWidth="2.2" />
                  <path d="M 210 0 L 194 104" fill="none" stroke="#8a5f24" strokeOpacity="0.2" strokeWidth="1.5" />
                  <circle cx="201" cy="52" r="22" fill="#c68b40" fillOpacity="0.14" stroke="#8a5f24" strokeOpacity="0.32" strokeWidth="0.9" />
                  <circle cx="201" cy="52" r="9.5" fill="#16181b" stroke="#e8bc76" strokeWidth="1.5" />
                  <circle cx="201" cy="52" r="3" fill="#e8bc76" />
                </svg>
                <span className="relative inline-flex items-center gap-1.5 rounded-[4px] border border-line-strong bg-raised/95 px-2 py-0.5 font-mono text-[0.65rem] tracking-[0.06em] text-slate uppercase">
                  <MapPin className="size-3 text-champagne-ink" strokeWidth={2} />
                  Illustrative local listing preview
                </span>
              </div>
            </div>

            {/* Foil-styled obsidian visiting card + REAL designed live-personalized social poster */}
            <div className="flex min-w-0 flex-col justify-between gap-4">
              <div className="try-obsidian-surface try-foil-sheen relative min-w-0 rounded-[10px] border border-[#d8a254]/35 p-5 text-[#f7f1e6] shadow-[inset_0_1px_0_rgb(255_244_214/0.12),0_18px_36px_-22px_rgb(22_24_27/0.5)] transition-transform duration-200 ease-out-quart hover:-translate-y-0.5 sm:p-6">
                <span className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#d8a254]/50" />
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#d8a254]/50" />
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

              {/* Designed Instagram/social poster frame: turns the photo into a real branded campaign post */}
              <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[10px] border border-line-strong bg-raised shadow-[0_1px_2px_rgb(22_24_27/0.04),0_14px_28px_-20px_rgb(60_40_10/0.2)]">
                <div className="flex min-w-0 items-center gap-2.5 px-4 py-2.5 sm:px-5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-champagne/50 bg-ink font-display text-[11px] font-bold text-[#e8bc76]">
                    {monogram}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-[13.5px] font-bold tracking-[-0.01em] text-ink">{name}</p>
                    <p className="font-mono text-[0.64rem] tracking-[0.08em] text-slate uppercase">Social post</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {["#16181b", "#c68b40", "#f3e6cf"].map((c) => (
                      <span key={c} className="size-3 rounded-[2px] border border-line-strong" style={{ background: c }} />
                    ))}
                  </div>
                </div>

                {/* Live-personalized branded poster canvas */}
                <div className="relative flex min-h-[192px] w-full flex-1 flex-col justify-between overflow-hidden border-t border-line bg-[#16181b] p-5 text-[#f7f1e6]">
                  <img
                    src={`/try-it/${b.id}-post.webp`}
                    alt=""
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover object-center"
                  />
                  {/* Smooth editorial dark scrim so gold/ivory poster typography hits AAA readability */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgb(22 24 27 / 0.42) 0%, rgb(22 24 27 / 0.28) 40%, rgb(22 24 27 / 0.84) 100%)",
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-[3px] border border-[#e8bc76]/55 bg-[#16181b]/65 px-2 py-0.5 font-mono text-[0.63rem] font-medium tracking-[0.12em] text-[#f2d6a0] uppercase">
                      {postMeta.tag}
                    </span>
                    <span className="font-mono text-[0.63rem] tracking-[0.1em] text-[#f7f1e6]/85 uppercase">
                      {name}
                    </span>
                  </div>

                  <div className="relative z-10 mt-8 flex items-end justify-between gap-3">
                    <p className="max-w-[18ch] font-display text-[1.28rem] leading-[1.12] font-bold tracking-[-0.02em] text-[#f7f1e6] [text-shadow:0_1px_8px_rgb(0_0_0/0.35)]">
                      {b.post}
                    </p>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-[4px] bg-[#c68b40] px-2.5 py-1 text-[0.72rem] font-semibold text-[#16181b]">
                      {postMeta.cta}
                      <ArrowUpRight className="size-3" strokeWidth={2.2} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </figure>
    </article>
  );
}
