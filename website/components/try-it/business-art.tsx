"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { BusinessId } from "@/lib/demo";
import { useStill } from "@/lib/use-still";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

/*
  Architectural facade suite for #try:
  Five DISTINCT studio-lit cream limestone, matte obsidian & brushed-brass miniature buildings (1280x720 WebP):
  - Shop: boutique storefront with twin striped awnings & gift-box display windows
  - Clinic: rounded modern stepped pavilion with cantilevered bronze canopy & medical cross medallion
  - Restaurant: two-story bronze mansard bistro with curved brass dome & sidewalk café tables
  - School: symmetrical campus with tall clock/bell cupola tower, arched library wings & grand steps
  - Factory: wide Swiss-industrial hall with 4 north-light sawtooth skylights, chimney & 2 dispatch bay doors

  Every signboard box below was measured directly from the rendered 1280x720 pixels so live typography mounts
  dead-center inside each building's real obsidian-and-brass fascia across every screen size.
*/

type SignBox = { left: number; top: number; width: number; height: number; mounted?: boolean };

const SIGN_BOXES: Record<BusinessId, SignBox> = {
  shop: { left: 29.53, top: 29.72, width: 40.86, height: 5.0 },
  clinic: { left: 39.69, top: 50.69, width: 20.47, height: 5.56 },
  restaurant: { left: 40.31, top: 48.33, width: 19.22, height: 6.11 },
  // Mounted brass-trimmed nameplate over the slim architrave so the school name stays crisp & readable
  school: { left: 33.4, top: 56.85, width: 33.2, height: 4.5, mounted: true },
  factory: { left: 20.16, top: 47.08, width: 40.0, height: 6.25 },
};

const FACADE_ALT: Record<BusinessId, string> = {
  shop: "Architectural cream limestone boutique shop with striped awnings and warm lit gift display windows",
  clinic: "Modern rounded cream limestone medical clinic pavilion with cantilevered bronze canopy and medical cross medallion",
  restaurant: "Two-story European cream limestone bistro with bronze mansard roof, brass entrance dome and sidewalk cafe tables",
  school: "Classical cream limestone school campus with tall clock and bell cupola tower, arched library wings and front steps",
  factory: "Swiss-industrial cream limestone manufacturing plant with four sawtooth skylights, chimney and twin dispatch bay doors",
};

// Mathematically derives container-query font size from each building's real 16:9 fascia width & height (16:9 height = 56.25cqw).
function signFontSize(name: string, box: SignBox): string {
  const len = Math.max(Array.from(name.trim()).length, 1);
  const signHeightCqw = box.height * 0.5625;
  const maxByHeightCqw = signHeightCqw * 0.62;
  const usableWidthCqw = box.width * 0.88;
  const cqw = Math.min(maxByHeightCqw, usableWidthCqw / (len * 0.8));
  const clamped = Math.max(0.8, cqw).toFixed(2);
  return `clamp(0.32rem, ${clamped}cqw, 0.96rem)`;
}

export function Sign({ id, name, kind }: { id: BusinessId; name: string; kind: string }) {
  const still = useStill();
  const [seen, setSeen] = useState({ id, changed: false });
  if (seen.id !== id) setSeen({ id, changed: true });
  const from = still || !seen.changed ? false : { opacity: 0.4, scale: 0.99 };
  const box = SIGN_BOXES[id];
  const displayName = name.trim() || "Sunrise";

  return (
    <div className="relative w-full">
      <div
        aria-hidden="true"
        className="@container relative aspect-[16/9] w-full select-none"
      >
        <motion.div
          key={`facade-${id}`}
          initial={from}
          animate={{ opacity: 1, scale: 1 }}
          transition={still ? { duration: 0.01 } : { duration: 0.28, ease: EASE }}
          className="relative size-full"
        >
          <img
            src={`/try-it/${id}.webp`}
            alt={FACADE_ALT[id]}
            width={1280}
            height={720}
            decoding="async"
            fetchPriority="high"
            className="block size-full object-contain"
          />

          {/* Live business name mounted dead-center onto the building's real obsidian-and-brass signboard */}
          <div
            className={cn(
              "pointer-events-none absolute flex items-center justify-center overflow-hidden px-[1%]",
              box.mounted &&
                "rounded-[2px] border border-[#c68b40]/85 bg-[#252422] shadow-[inset_0_1px_0_rgb(255_244_214/0.14),0_2px_6px_rgb(22_24_27/0.28)]",
            )}
            style={{
              left: `${box.left}%`,
              top: `${box.top}%`,
              width: `${box.width}%`,
              height: `${box.height}%`,
            }}
          >
            <span
              className="w-full truncate text-center font-display leading-none font-semibold tracking-[0.08em] text-[#f2d6a0] uppercase [text-shadow:0_1px_2px_rgb(0_0_0/0.65)]"
              style={{ fontSize: signFontSize(displayName, box) }}
            >
              {displayName}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Subtle architectural status line tucked directly under the stone plinth */}
      <div aria-hidden="true" className="mt-1 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-line-strong" />
        <span className="font-mono text-[0.68rem] font-medium tracking-[0.14em] text-champagne-ink uppercase">
          {kind}
        </span>
        <span className="h-px w-8 bg-line-strong" />
      </div>
    </div>
  );
}

/* Stage 2 storefront hero banner: dedicated full-bleed ground-floor crop (960x280 WebP) — zero blank signboard,
   zero empty beige margins, full awnings/tables/steps/doors visible on every building. */
export function Banner({ id }: { id: BusinessId }) {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 aspect-[960/280] w-full overflow-hidden border-b border-line bg-[#efe5d4]"
    >
      <img
        src={`/try-it/${id}-banner.webp`}
        alt=""
        width={960}
        height={280}
        loading="lazy"
        decoding="async"
        className="block size-full object-cover object-bottom transition-transform duration-500 ease-out-quart group-hover:scale-[1.02]"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgb(22 24 27 / 0.02) 0%, transparent 55%, rgb(22 24 27 / 0.1) 100%)",
        }}
      />
    </div>
  );
}

/* Compact monoline editorial emblem used as watermark/seal accent on the obsidian Visiting Card. */
export function Motif({ id, dark = false }: { id: BusinessId; dark?: boolean }) {
  const stroke = dark ? "#f7f1e6" : "#16181b";
  const accent = dark ? "#e8bc76" : "#8a5f24";

  return (
    <svg viewBox="0 0 32 32" className="size-7 shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {id === "shop" && (
        <g strokeWidth="1.25">
          <path d="M 4 12 L 6.5 6 H 25.5 L 28 12" stroke={stroke} strokeOpacity="0.9" />
          <path d="M 4 12 A 4 3 0 0 0 12 12 A 4 3 0 0 0 20 12 A 4 3 0 0 0 28 12" stroke={accent} />
          <rect x="6.5" y="14.5" width="19" height="11.5" rx="1" stroke={stroke} strokeOpacity="0.88" />
          <line x1="16" y1="14.5" x2="16" y2="26" stroke={accent} />
        </g>
      )}
      {id === "clinic" && (
        <g strokeWidth="1.25">
          <circle cx="16" cy="16" r="11" stroke={stroke} strokeOpacity="0.88" />
          <circle cx="16" cy="16" r="8" stroke={accent} strokeOpacity="0.45" strokeDasharray="1.8 2.4" />
          <path d="M 16 10.5 V 21.5 M 10.5 16 H 21.5" stroke={accent} strokeWidth="1.7" />
        </g>
      )}
      {id === "restaurant" && (
        <g strokeWidth="1.25">
          <line x1="16" y1="4" x2="16" y2="9.5" stroke={stroke} strokeOpacity="0.88" />
          <path d="M 6.5 19.5 A 9.5 8.5 0 0 1 25.5 19.5 Z" stroke={accent} />
          <circle cx="16" cy="21" r="1.7" fill={accent} stroke="none" />
          <line x1="9" y1="25.5" x2="23" y2="25.5" stroke={stroke} strokeOpacity="0.72" />
        </g>
      )}
      {id === "school" && (
        <g strokeWidth="1.25">
          <path d="M 5 13 L 16 5 L 27 13 Z" stroke={accent} />
          <line x1="8" y1="15.5" x2="8" y2="24" stroke={stroke} strokeOpacity="0.88" />
          <line x1="16" y1="15.5" x2="16" y2="24" stroke={stroke} strokeOpacity="0.88" />
          <line x1="24" y1="15.5" x2="24" y2="24" stroke={stroke} strokeOpacity="0.88" />
          <line x1="5" y1="26" x2="27" y2="26" stroke={stroke} strokeOpacity="0.88" />
        </g>
      )}
      {id === "factory" && (
        <g strokeWidth="1.25">
          <path d="M 4 17 L 11.5 10 V 17 L 19 10 V 17 L 28 17 V 26 H 4 Z" stroke={stroke} strokeOpacity="0.88" />
          <line x1="23.5" y1="6.5" x2="23.5" y2="14" stroke={accent} />
          <rect x="9" y="20" width="14" height="6" stroke={accent} />
        </g>
      )}
    </svg>
  );
}

/* Bespoke miniature item thumbnail inside Stage 2's selectable rows so the storefront feels rich and tangible. */
export function ItemArt({ id, index, active }: { id: BusinessId; index: number; active: boolean }) {
  const stroke = active ? "#16181b" : "#4d4940";
  const accent = active ? "#8a5f24" : "#c68b40";
  const fill = active ? "#e8bc76" : "#f3e6cf";

  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-[6px] border border-line-strong bg-raised"
    >
      <svg viewBox="0 0 28 28" className="size-6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {id === "shop" && index === 0 && (
          <g strokeWidth="1.35">
            <rect x="5" y="11" width="18" height="12" rx="1.5" fill={fill} fillOpacity="0.55" stroke={stroke} />
            <rect x="4" y="8" width="20" height="4" rx="1" fill={fill} stroke={stroke} />
            <line x1="14" y1="8" x2="14" y2="23" stroke={accent} strokeWidth="1.5" />
            <path d="M 14 8 C 11 4, 8 5, 10 8 M 14 8 C 17 4, 20 5, 18 8" stroke={accent} />
          </g>
        )}
        {id === "shop" && index === 1 && (
          <g strokeWidth="1.35">
            <path d="M 5 14 H 23 L 21 23 H 7 Z" fill={fill} fillOpacity="0.6" stroke={stroke} />
            <rect x="8" y="8" width="5" height="6" rx="0.8" fill={fill} stroke={accent} />
            <rect x="15" y="7" width="5" height="7" rx="0.8" fill={fill} stroke={stroke} />
            <line x1="5" y1="17.5" x2="23" y2="17.5" stroke={accent} />
          </g>
        )}
        {id === "shop" && index === 2 && (
          <g strokeWidth="1.35">
            <rect x="5" y="9" width="15" height="12" rx="1.2" fill={fill} fillOpacity="0.5" stroke={stroke} />
            <rect x="8" y="6" width="15" height="12" rx="1.2" fill="#fdfaf4" stroke={stroke} />
            <path d="M 8 7 L 15.5 13 L 23 7" stroke={accent} />
          </g>
        )}

        {id === "clinic" && index === 0 && (
          <g strokeWidth="1.35">
            <path d="M 8 7 V 13 A 5 5 0 0 0 18 13 V 7" stroke={stroke} />
            <path d="M 13 18 V 20 A 3.5 3.5 0 0 0 20 20 V 15" stroke={accent} />
            <circle cx="20" cy="13.5" r="2" fill={fill} stroke={accent} />
          </g>
        )}
        {id === "clinic" && index === 1 && (
          <g strokeWidth="1.35">
            <rect x="5" y="7" width="18" height="16" rx="2" fill={fill} fillOpacity="0.45" stroke={stroke} />
            <line x1="5" y1="12" x2="23" y2="12" stroke={stroke} />
            <line x1="10" y1="5" x2="10" y2="8.5" stroke={accent} strokeWidth="1.6" />
            <line x1="18" y1="5" x2="18" y2="8.5" stroke={accent} strokeWidth="1.6" />
            <path d="M 10.5 17.5 L 13 20 L 17.5 15.5" stroke={accent} strokeWidth="1.6" />
          </g>
        )}
        {id === "clinic" && index === 2 && (
          <g strokeWidth="1.35">
            <circle cx="14" cy="14" r="9.5" fill={fill} fillOpacity="0.5" stroke={stroke} />
            <path d="M 14 9 V 19 M 9 14 H 19" stroke={accent} strokeWidth="1.9" />
          </g>
        )}

        {id === "restaurant" && index === 0 && (
          <g strokeWidth="1.35">
            <path d="M 5 18 A 9 8 0 0 1 23 18 Z" fill={fill} fillOpacity="0.65" stroke={stroke} />
            <line x1="3.5" y1="20.5" x2="24.5" y2="20.5" stroke={stroke} strokeWidth="1.5" />
            <circle cx="14" cy="8.5" r="1.8" fill={accent} stroke={stroke} />
          </g>
        )}
        {id === "restaurant" && index === 1 && (
          <g strokeWidth="1.35">
            <circle cx="14" cy="14" r="9.5" fill={fill} fillOpacity="0.5" stroke={stroke} />
            <circle cx="11" cy="11.5" r="2.5" fill="#fdfaf4" stroke={accent} />
            <circle cx="17.5" cy="11.5" r="2.5" fill="#fdfaf4" stroke={accent} />
            <circle cx="14" cy="17.5" r="3" fill="#fdfaf4" stroke={stroke} />
          </g>
        )}
        {id === "restaurant" && index === 2 && (
          <g strokeWidth="1.35">
            <path d="M 7 15 H 21 V 18 A 5 5 0 0 1 16 23 H 12 A 5 5 0 0 1 7 18 Z" fill={fill} fillOpacity="0.65" stroke={stroke} />
            <path d="M 5.5 14 H 22.5" stroke={accent} strokeWidth="1.6" />
            <path d="M 10.5 10.5 C 10.5 8.5, 11.5 8, 11.5 6.5 M 14 10.5 C 14 8.5, 15 8, 15 6.5 M 17.5 10.5 C 17.5 8.5, 18.5 8, 18.5 6.5" stroke={accent} />
          </g>
        )}

        {id === "school" && index === 0 && (
          <g strokeWidth="1.35">
            <path d="M 5 12 L 14 6 L 23 12 Z" fill={fill} stroke={accent} />
            <path d="M 8 12 V 22 M 14 12 V 22 M 20 12 V 22 M 5 22 H 23" stroke={stroke} />
          </g>
        )}
        {id === "school" && index === 1 && (
          <g strokeWidth="1.35">
            <path d="M 5 8 C 9 8, 12 9.5, 14 11 C 16 9.5, 19 8, 23 8 V 21 C 19 21, 16 22, 14 23 C 12 22, 9 21, 5 21 Z" fill={fill} fillOpacity="0.55" stroke={stroke} />
            <line x1="14" y1="11" x2="14" y2="23" stroke={accent} />
          </g>
        )}
        {id === "school" && index === 2 && (
          <g strokeWidth="1.35">
            <circle cx="14" cy="10" r="4" fill={fill} stroke={stroke} />
            <path d="M 7 22 A 7 6 0 0 1 21 22" fill={fill} fillOpacity="0.45" stroke={accent} />
          </g>
        )}

        {id === "factory" && index === 0 && (
          <g strokeWidth="1.35">
            <path d="M 14 5 L 22 9.5 V 18.5 L 14 23 L 6 18.5 V 9.5 Z" fill={fill} fillOpacity="0.55" stroke={stroke} />
            <path d="M 6 9.5 L 14 14 L 22 9.5 M 14 14 V 23" stroke={accent} />
          </g>
        )}
        {id === "factory" && index === 1 && (
          <g strokeWidth="1.35">
            <rect x="5" y="13" width="8.5" height="8" rx="0.8" fill={fill} stroke={stroke} />
            <rect x="14.5" y="13" width="8.5" height="8" rx="0.8" fill={fill} stroke={stroke} />
            <rect x="9.5" y="6" width="9" height="7" rx="0.8" fill="#fdfaf4" stroke={accent} />
            <line x1="4" y1="23" x2="24" y2="23" stroke={accent} strokeWidth="1.6" />
          </g>
        )}
        {id === "factory" && index === 2 && (
          <g strokeWidth="1.35">
            <rect x="7" y="7" width="14" height="14" rx="1" fill={fill} fillOpacity="0.45" stroke={stroke} strokeDasharray="2.5 2" />
            <path d="M 4 7 H 6 M 4 21 H 6 M 5 7 V 21" stroke={accent} />
            <path d="M 7 24 H 21 M 7 23 V 25 M 21 23 V 25" stroke={accent} />
          </g>
        )}
      </svg>
    </span>
  );
}
