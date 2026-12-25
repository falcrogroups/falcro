"use client";

import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  AppWindow,
  ArrowDown,
  ArrowRight,
  Bell,
  Check,
  Clock,
  Copy,
  FileText,
  Globe,
  MapPinned,
  MessageSquare,
  Monitor,
  Navigation,
  Phone,
  Receipt,
  RotateCcw,
  Route,
  Search,
  Smartphone,
  Sparkles,
  SwatchBook,
  TabletSmartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { QUOTE, services, type Service } from "@/lib/content";
import { scrollToId } from "@/lib/scroll";
import { useStill } from "@/lib/use-still";
import { cn } from "@/lib/utils";
import { SERVICE_EVENT, type ServiceChoice } from "./quote-form";
import { SampleNote } from "./try-it/stage-head";
import { Button } from "./ui/button";
import { EASE, PILL, QUICK } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const serviceIcons: Record<string, LucideIcon> = {
  websites: AppWindow,
  apps: TabletSmartphone,
  ai: Sparkles,
  design: SwatchBook,
  seo: MapPinned,
};

/*
  What we build: clean hairline editorial service index on the left (only the active row lifts into a crisp ivory card)
  paired with ONE unified, bright, multi-architecture interactive preview stage on the right (inline inside active row < lg).
  Every #svc-<id> anchor, deep-link hash settlement, mobile scroll-hold, and SERVICE_EVENT stays intact.
*/
export default function Services() {
  const [activeId, setActiveId] = useState<string>(services[0].id);
  const [settled, setSettled] = useState(false);
  const activeRef = useRef(activeId);
  const still = useStill();
  const stopHolding = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeRef.current = activeId;
  }, [activeId]);
  useEffect(() => () => stopHolding.current?.(), []);

  const open = (id: string, heading: HTMLElement) => {
    stopHolding.current?.();
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const start = heading.getBoundingClientRect().top;
      const until = performance.now() + 450;
      let raf = 0;
      const hold = () => {
        const moved = heading.getBoundingClientRect().top - start;
        if (Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: "instant" });
        if (performance.now() < until) raf = requestAnimationFrame(hold);
        else stop();
      };
      const stop = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("touchmove", stop);
        window.removeEventListener("wheel", stop);
        stopHolding.current = null;
      };
      window.addEventListener("touchmove", stop, { passive: true });
      window.addEventListener("wheel", stop, { passive: true });
      stopHolding.current = stop;
      raf = requestAnimationFrame(hold);
    }
    setActiveId(id);
  };

  useEffect(() => {
    const show = (hash: string) => {
      const id = hash.startsWith("#svc-") ? hash.slice(5) : "";
      if (!services.some((s) => s.id === id)) return null;
      stopHolding.current?.();
      const changed = activeRef.current !== id;
      flushSync(() => {
        setSettled(true);
        setActiveId(id);
      });
      requestAnimationFrame(() => requestAnimationFrame(() => setSettled(false)));
      return changed ? id : null;
    };
    const onHash = () => {
      const id = show(window.location.hash);
      if (id) document.getElementById(`svc-${id}`)?.scrollIntoView({ behavior: "instant", block: "start" });
    };
    const onHashLink = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#svc-"]');
      if (link) show(link.hash);
    };
    const first = requestAnimationFrame(onHash);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("click", onHashLink, true);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("click", onHashLink, true);
    };
  }, []);

  const activeIdx = Math.max(0, services.findIndex((s) => s.id === activeId));
  const activeService = services[activeIdx] ?? services[0];

  const requestQuote = (id: string) => {
    window.dispatchEvent(new CustomEvent<ServiceChoice>(SERVICE_EVENT, { detail: { service: id } }));
    history.replaceState(null, "", `?service=${id}#quote`);
    scrollToId("quote-form");
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
      {/* Left: Hairline editorial index */}
      <div className="min-w-0 [overflow-anchor:none] lg:col-span-5">
        <div className="border-t border-line-strong">
          {services.map((s, idx) => {
            const isActive = s.id === activeId;
            const Icon = serviceIcons[s.id] ?? AppWindow;
            return (
              <article
                key={s.id}
                id={`svc-${s.id}`}
                aria-labelledby={`svc-${s.id}-h`}
                className={cn(
                  "min-w-0 transition-[background-color,border-color,box-shadow] duration-200 ease-out-quart",
                  isActive
                    ? "my-2 rounded-[10px] border border-champagne/85 bg-raised shadow-[0_1px_2px_rgb(22_24_27/0.04),0_18px_36px_-22px_rgb(60_40_10/0.22)]"
                    : "border-b border-line bg-transparent hover:bg-surface/45",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`svc-panel-${s.id}`}
                  onClick={(e) => open(s.id, e.currentTarget)}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-3 text-left",
                    isActive ? "p-4 pb-3.5 sm:p-6 sm:pb-4" : "px-2 py-5 sm:px-3",
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-champagne text-ink shadow-[inset_0_1px_0_rgb(255_244_214/0.4)] sm:size-10"
                      >
                        <Icon className="size-[18px] sm:size-5" strokeWidth={1.85} />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-7 shrink-0 font-mono text-[0.78rem] font-medium tracking-[0.06em] text-champagne-ink tabular"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    )}
                    <div className="min-w-0">
                      <h3
                        id={`svc-${s.id}-h`}
                        className={cn(
                          "leading-[1.18] tracking-[-0.02em] text-ink",
                          isActive ? "text-[clamp(1.15rem,1.9vw,1.42rem)]" : "text-[clamp(1.06rem,1.5vw,1.22rem)] font-semibold",
                        )}
                      >
                        {isActive ? (
                          <span className="mr-1.5 font-mono text-[0.75rem] font-medium tracking-[0.06em] text-champagne-ink tabular sm:mr-2 sm:text-[0.78rem]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        ) : null}
                        {s.name}
                      </h3>
                      {isActive ? <p className="mt-1 text-[0.9rem] leading-snug text-ink-soft sm:text-[0.94rem]">{s.headline}</p> : null}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-200 ease-out-quart",
                      isActive ? "rotate-90 border-champagne bg-champagne-wash text-ink" : "border-line-strong text-slate",
                    )}
                  >
                    <ArrowRight className="size-3.5" strokeWidth={1.85} />
                  </span>
                </button>

                <div
                  id={`svc-panel-${s.id}`}
                  aria-hidden={!isActive}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out-expo motion-reduce:transition-none",
                    settled && "transition-none",
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="min-w-0 overflow-hidden">
                    <div className="border-t border-line px-3.5 pt-4 pb-5 sm:px-6 sm:pb-6">
                      <ul className="grid gap-2.5">
                        {s.points.map((p) => (
                          <li key={p} className="grid grid-cols-[18px_1fr] gap-2.5 text-[0.92rem] leading-snug text-ink sm:text-[0.95rem]">
                            <Check className="mt-[0.18em] size-4 text-champagne-ink" strokeWidth={2.2} aria-hidden />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 rounded-[6px] border border-line bg-surface/65 px-3 py-2.5 text-[0.86rem] leading-snug text-ink-soft sm:px-3.5 sm:text-[0.88rem]">
                        <span className="font-semibold text-ink">Good for: </span>
                        {s.goodFor}
                      </p>

                      {/* Mobile/tablet inline preview with generous full width */}
                      {isActive ? (
                        <div className="mt-5 min-w-0 lg:hidden">
                          <ServicePreview service={s} still={still} play />
                        </div>
                      ) : null}

                      <div className="mt-5">
                        <button
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => requestQuote(s.id)}
                          className="try-cta-bevel inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-champagne px-5 text-[0.92rem] font-medium text-ink transition-[background-color,box-shadow] hover:bg-champagne-hover sm:w-auto"
                        >
                          <span>
                            Get a quote for this service<span className="sr-only">: {s.name}</span>
                          </span>
                          <ArrowRight className="size-4" strokeWidth={1.85} aria-hidden />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.92rem] text-ink-soft">Choose one, or combine them. Every service starts with a quote.</p>
          <Button asChild size="sm" className="try-cta-bevel w-full shrink-0 sm:w-auto">
            <a href="#quote">
              {QUOTE}
              <ArrowRight className="size-4 transition-transform duration-200 ease-out-quart group-hover/btn:translate-x-0.5" strokeWidth={1.85} aria-hidden />
            </a>
          </Button>
        </div>
      </div>

      {/* Right: Unified elevated alabaster showcase stage */}
      <div className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block">
        <div className="overflow-hidden rounded-[12px] border border-line-strong bg-raised p-6 shadow-[0_1px_2px_rgb(22_24_27/0.04),0_22px_48px_-26px_rgb(60_40_10/0.22)] sm:p-7">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3.5">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-[0.74rem] font-medium tracking-[0.1em] text-champagne-ink tabular">
                {String(activeIdx + 1).padStart(2, "0")}
              </span>
              <p className="font-display text-[1.2rem] font-bold tracking-[-0.02em] text-ink">{activeService.name}</p>
            </div>
            <span className="font-mono text-[0.65rem] tracking-[0.12em] text-slate uppercase">
              {stageLabels[activeService.id] ?? "Interactive preview"}
            </span>
          </div>

          <div className="mt-4 grid">
            {services.map((s) => {
              const on = s.id === activeId;
              return (
                <div key={s.id} inert={!on} className={cn("col-start-1 row-start-1", !on && "invisible")}>
                  <ServicePreview service={s} still={still} play={on} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const stageLabels: Record<string, string> = {
  websites: "3 architectures",
  apps: "Phone + ERP",
  ai: "Live agent demo",
  design: "Brand kit",
  seo: "Before / After",
};

const sampleNotes: Record<string, string> = {
  websites: "Switch between 3 custom architectures, toggle Desktop / Phone, or edit the live offer pill.",
  apps: "Switch between 3 app & ERP workflows, then tap the action button to watch both screens sync.",
  ai: "Try replying to an enquiry, approving a supplier bill, or drafting a reorder note.",
  design: "Switch 3 brand directions or tap any deliverable to inspect the unified identity kit.",
  seo: "Illustrative setup — toggle Before / After. Your ranking depends on your area and competition.",
};

function ServicePreview({ service, still, play }: { service: Service; still: boolean; play: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (!play || still || !ref.current?.offsetParent) return;
      gsap.fromTo(
        "[data-piece]",
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          ease: "power3.out",
          stagger: 0.045,
          delay: 0.02,
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
        },
      );
    },
    { scope: ref, dependencies: [play, still], revertOnUpdate: true },
  );
  return (
    <figure ref={ref} className="min-w-0">
      <SampleNote tone="editorial">{sampleNotes[service.id]}</SampleNote>
      <Picture service={service} still={still} />
    </figure>
  );
}

function Picture({ service, still }: { service: Service; still: boolean }) {
  switch (service.id) {
    case "websites":
      return <WebsitesPreview still={still} />;
    case "apps":
      return <AppsPreview still={still} />;
    case "ai":
      return <AiAgentPreview still={still} />;
    case "design":
      return <DesignPreview still={still} />;
    case "seo":
      return <SeoPreview still={still} />;
    default:
      return null;
  }
}

/* =========================================================================
   01. WEBSITES — 3 Real Architectures (Editorial · Bento · Heritage)
       Bright un-darkened travertine arch showcase + crisp mobile view (never squished!)
       and overlapping obsidian phone on sm+ with safe clearance.
   ========================================================================= */
type WebArch = "editorial" | "bento" | "heritage";

const WEB_ARCHES: { id: WebArch; label: string; sub: string }[] = [
  { id: "editorial", label: "Editorial", sub: "Asymmetric" },
  { id: "bento", label: "Bento", sub: "Grid" },
  { id: "heritage", label: "Heritage", sub: "Symmetrical" },
];

function formatOfferBadge(raw: string): string {
  const t = raw.trim();
  if (!t) return "Handwoven in Chennai";
  if (t.length <= 8 && !/\boff\b|\boffer\b|\bnew\b/i.test(t)) return `Offer · ${t}`;
  return t;
}

function ArchWireframe({ id }: { id: WebArch }) {
  if (id === "editorial") {
    return (
      <svg viewBox="0 0 64 36" className="h-6 w-11 sm:h-7 sm:w-12" aria-hidden="true">
        <rect x="2" y="2" width="60" height="32" rx="2.5" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
        <line x1="6" y1="8" x2="58" y2="8" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
        <rect x="6" y="12" width="24" height="10" rx="1" fill="currentColor" fillOpacity="0.16" />
        <rect x="34" y="12" width="24" height="18" rx="1.5" fill="currentColor" fillOpacity="0.3" />
        <line x1="6" y1="26" x2="26" y2="26" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === "bento") {
    return (
      <svg viewBox="0 0 64 36" className="h-6 w-11 sm:h-7 sm:w-12" aria-hidden="true">
        <rect x="2" y="2" width="60" height="32" rx="2.5" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="6" y="6" width="32" height="15" rx="1.5" fill="currentColor" fillOpacity="0.3" />
        <rect x="41" y="6" width="17" height="15" rx="1.5" fill="currentColor" fillOpacity="0.18" />
        <rect x="6" y="24" width="18" height="6" rx="1" fill="currentColor" fillOpacity="0.18" />
        <rect x="27" y="24" width="31" height="6" rx="1" fill="currentColor" fillOpacity="0.18" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 36" className="h-6 w-11 sm:h-7 sm:w-12" aria-hidden="true">
      <rect x="2" y="2" width="60" height="32" rx="2.5" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="20" y1="7" x2="44" y2="7" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      <rect x="12" y="11" width="40" height="12" rx="1.5" fill="currentColor" fillOpacity="0.3" />
      <rect x="12" y="26" width="18" height="4" rx="1" fill="currentColor" fillOpacity="0.16" />
      <rect x="34" y="26" width="18" height="4" rx="1" fill="currentColor" fillOpacity="0.16" />
    </svg>
  );
}

function WebsitesPreview({ still }: { still: boolean }) {
  const [arch, setArch] = useState<WebArch>("editorial");
  const [view, setView] = useState<"desktop" | "phone">("desktop");
  const [editing, setEditing] = useState(false);
  const [offerInput, setOfferInput] = useState("");
  const uid = useId();
  const offerPill = formatOfferBadge(offerInput);

  return (
    <div className="min-w-0 space-y-3.5 sm:space-y-4">
      {/* Control bar — stacks cleanly in 2 crisp rows on mobile, single row on sm+ */}
      <div data-piece className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="inline-flex w-full justify-between rounded-full border border-line-strong bg-bg p-1 sm:w-auto sm:justify-start">
          {WEB_ARCHES.map((item) => {
            const on = arch === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => setArch(item.id)}
                className={cn(
                  "relative min-h-9 flex-1 cursor-pointer rounded-full px-3 text-[0.78rem] whitespace-nowrap transition-colors sm:min-h-8 sm:flex-none",
                  on ? "font-semibold text-ink" : "text-ink-soft hover:text-ink",
                )}
              >
                {on ? (
                  <motion.span layoutId={`${uid}-arch`} transition={still ? { duration: 0.01 } : PILL} className="absolute inset-0 rounded-full bg-champagne" />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <div className="inline-flex rounded-full border border-line-strong bg-bg p-0.5">
            {(["desktop", "phone"] as const).map((mode) => {
              const on = view === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setView(mode)}
                  className={cn(
                    "relative inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[0.75rem] transition-colors",
                    on ? "font-medium text-ink" : "text-ink-soft hover:text-ink",
                  )}
                >
                  {on ? (
                    <motion.span layoutId={`${uid}-device`} transition={still ? { duration: 0.01 } : PILL} className="absolute inset-0 rounded-full bg-raised shadow-[0_1px_2px_rgb(22_24_27/0.08)]" />
                  ) : null}
                  {mode === "desktop" ? <Monitor className="relative z-10 size-3" /> : <Smartphone className="relative z-10 size-3" />}
                  <span className="relative z-10 capitalize">{mode}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            aria-expanded={editing}
            onClick={() => setEditing((v) => !v)}
            className={cn(
              "min-h-9 shrink-0 cursor-pointer rounded-full border px-3 text-[0.76rem] font-medium whitespace-nowrap transition-colors sm:min-h-8",
              editing
                ? "border-ink bg-ink text-[#f7f1e6]"
                : "border-line-strong bg-raised text-ink hover:border-champagne",
            )}
          >
            {editing ? "Done" : "Edit offer"}
          </button>
        </div>
      </div>

      {/* Live offer editor */}
      <AnimatePresence initial={false}>
        {editing ? (
          <motion.div
            initial={still ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: EASE }}
            className="rounded-[8px] border border-champagne/65 bg-champagne-wash/55 p-3"
          >
            <label htmlFor={`${uid}-offer`} className="block font-mono text-[0.64rem] font-medium tracking-[0.1em] text-champagne-ink uppercase">
              Live offer badge — updates both screens
            </label>
            <input
              id={`${uid}-offer`}
              type="text"
              maxLength={34}
              value={offerInput}
              onChange={(e) => setOfferInput(e.target.value)}
              placeholder="Handwoven in Chennai"
              className="mt-2 h-10 w-full rounded-[6px] border border-line-strong bg-raised px-3 text-[0.86rem] text-ink outline-none focus:border-ink sm:h-9"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["10% off", "Complimentary Styling", "Pongal Sale"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setOfferInput(preset)}
                  className="cursor-pointer rounded-full border border-line-strong bg-raised px-2.5 py-1 text-[0.72rem] text-ink hover:border-champagne"
                >
                  {preset}
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main Preview Stage:
          - On mobile (< sm): cleanly shows the selected device FULL size (no overlapping squish!).
          - On sm+: shows the iconic overlapping Desktop Browser + Matte-Obsidian Phone! */}
      <div data-piece className="relative flex min-h-[300px] items-center justify-center rounded-[10px] bg-bg p-3 sm:min-h-[348px] sm:px-6 sm:py-6">
        {/* DESKTOP BROWSER */}
        <motion.div
          animate={{
            scale: view === "desktop" ? 1 : 0.94,
            opacity: view === "desktop" ? 1 : 0.45,
          }}
          transition={still ? { duration: 0.01 } : { duration: 0.3, ease: EASE }}
          onClick={() => view !== "desktop" && setView("desktop")}
          className={cn(
            "relative w-full min-w-0 overflow-hidden rounded-[9px] border border-line-strong bg-raised shadow-[0_18px_36px_-22px_rgb(22_24_27/0.24)]",
            view === "phone" ? "hidden sm:z-0 sm:mr-16 sm:block sm:cursor-pointer" : "z-10 sm:mr-14",
          )}
        >
          <div className="flex items-center justify-between gap-2 border-b border-line bg-surface/75 px-3 py-1.5">
            <div aria-hidden="true" className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-line-strong" />
              <span className="size-2 rounded-full bg-line-strong" />
              <span className="size-2 rounded-full bg-line-strong" />
            </div>
            <div className="h-3 w-28 rounded-full bg-raised/90 sm:h-3.5 sm:w-36" />
            <span className="font-mono text-[0.58rem] tracking-[0.08em] text-slate uppercase">Kaveri</span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {arch === "editorial" ? (
              <motion.div
                key="editorial"
                initial={still ? false : { opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5 sm:px-4">
                  <span className="font-display text-[0.8rem] font-bold tracking-[0.06em] text-ink uppercase sm:text-[0.82rem]">Kaveri Textiles</span>
                  <div className="hidden items-center gap-3 text-[0.7rem] text-ink-soft sm:flex">
                    <span>Sarees</span>
                    <span>Tailoring</span>
                    <span>Visit</span>
                  </div>
                </div>
                <div className="grid sm:grid-cols-[1.15fr_0.85fr]">
                  {/* Image sits cleanly on top on mobile so framing feels editorial */}
                  <div className="relative order-first h-[168px] overflow-hidden bg-[#efe4d2] sm:order-last sm:h-[212px]">
                    <img
                      src="/services/atelier-arch.webp"
                      alt="Sunlit cream travertine boutique atelier with curved arches"
                      width={720}
                      height={960}
                      loading="lazy"
                      decoding="async"
                      className="block size-full object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-4 sm:p-5">
                    <span className="font-mono text-[0.58rem] font-medium tracking-[0.14em] text-champagne-ink uppercase">
                      Private showroom
                    </span>
                    <p className="mt-1.5 font-display text-[1.15rem] leading-[1.14] font-bold tracking-[-0.025em] text-ink sm:mt-2 sm:text-[1.28rem]">
                      Handloom Silks, Crafted to Last
                    </p>
                    <span className="mt-2.5 inline-flex w-fit items-center rounded-full border border-line-strong bg-surface/80 px-2.5 py-0.5 text-[0.7rem] font-medium text-ink">
                      {offerPill}
                    </span>
                    <span className="mt-3 inline-flex w-fit rounded-full bg-ink px-3.5 py-1.5 text-[0.7rem] font-medium text-[#f7f1e6]">
                      Explore Collection
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 border-t border-line px-4 py-3 sm:pr-[168px]">
                  <div className="min-w-0">
                    <span className="font-mono text-[0.6rem] text-champagne-ink">01</span>
                    <span className="ml-1.5 text-[0.76rem] font-semibold text-ink">Silk Sarees</span>
                    <span className="block text-[0.68rem] text-slate">From ₹3,000</span>
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[0.6rem] text-champagne-ink">02</span>
                    <span className="ml-1.5 text-[0.76rem] font-semibold text-ink">Tailoring</span>
                    <span className="block text-[0.68rem] text-slate">Ready in 48 hrs</span>
                  </div>
                </div>
              </motion.div>
            ) : arch === "bento" ? (
              <motion.div
                key="bento"
                initial={still ? false : { opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="p-3.5 sm:pr-[116px]"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-display text-[0.8rem] font-bold tracking-[0.04em] text-ink uppercase">Kaveri Textiles</span>
                  <span className="rounded-full bg-ink px-2.5 py-0.5 text-[0.64rem] font-medium text-[#f7f1e6]">Call now</span>
                </div>
                {/* Stacks cleanly 1-column on mobile instead of squished 7/5 slivers */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                  <div className="overflow-hidden rounded-[7px] bg-[#efe4d2] sm:col-span-7">
                    <img
                      src="/services/atelier-arch.webp"
                      alt="Sunlit travertine boutique showroom"
                      width={720}
                      height={960}
                      loading="lazy"
                      decoding="async"
                      className="block h-[142px] w-full object-cover object-center"
                    />
                  </div>
                  <div className="try-obsidian-surface flex flex-col justify-between gap-2 rounded-[7px] p-3 text-[#f7f1e6] sm:col-span-5">
                    <span className="font-mono text-[0.55rem] tracking-[0.12em] text-[#e8bc76] uppercase">Featured</span>
                    <div>
                      <p className="font-display text-[0.86rem] leading-tight font-bold text-[#f7f1e6] sm:text-[0.82rem]">{offerPill}</p>
                      <span className="mt-2 inline-block rounded-[4px] bg-[#c68b40] px-2.5 py-0.5 text-[0.62rem] font-semibold text-ink">View</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:col-span-12 sm:grid-cols-12">
                    <div className="rounded-[7px] border border-line bg-bg px-3 py-2.5 sm:col-span-5">
                      <span className="block text-[0.74rem] font-semibold text-ink">Silk Sarees</span>
                      <span className="font-mono text-[0.68rem] text-champagne-ink">From ₹3,000</span>
                    </div>
                    <div className="flex items-center justify-between rounded-[7px] border border-line bg-bg px-3 py-2.5 sm:col-span-7">
                      <div className="min-w-0">
                        <span className="block truncate text-[0.74rem] font-semibold text-ink">Custom Tailoring</span>
                        <span className="block truncate text-[0.65rem] text-slate">Ready in 48 hrs</span>
                      </div>
                      <ArrowRight className="size-3.5 shrink-0 text-champagne-ink" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="heritage"
                initial={still ? false : { opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="p-4 text-center sm:pr-[148px]"
              >
                <span className="font-mono text-[0.58rem] tracking-[0.14em] text-champagne-ink uppercase">Chennai · Handloom House</span>
                <p className="mt-1 font-display text-[1.06rem] font-bold tracking-[0.04em] text-ink uppercase sm:text-[1.08rem]">Kaveri Textiles</p>
                <div className="mt-2.5 overflow-hidden rounded-[7px] border border-line bg-[#efe4d2]">
                  <img
                    src="/services/atelier-arch.webp"
                    alt="Bright heritage boutique interior arches"
                    width={720}
                    height={960}
                    loading="lazy"
                    decoding="async"
                    className="block h-[132px] w-full object-cover object-center sm:h-[116px]"
                  />
                </div>
                <span className="mt-3 inline-flex items-center rounded-full border border-champagne/65 bg-champagne-wash/75 px-3 py-0.5 text-[0.7rem] font-medium text-ink">
                  {offerPill}
                </span>
                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-line pt-2.5 text-center">
                  <div>
                    <span className="block text-[0.74rem] font-semibold text-ink">Silk Sarees</span>
                    <span className="text-[0.66rem] text-slate">From ₹3,000</span>
                  </div>
                  <div>
                    <span className="block text-[0.74rem] font-semibold text-ink">Tailoring</span>
                    <span className="text-[0.66rem] text-slate">Ready in 48 hrs</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Matte-Obsidian Smartphone:
            - Full readable 216px centered card when view === "phone" on mobile
            - Sleek overlapping bottom-right touch on sm+ */}
        <motion.div
          animate={
            view === "phone"
              ? { scale: 1, y: 0, opacity: 1 }
              : { scale: 0.94, y: 8, opacity: 1 }
          }
          transition={still ? { duration: 0.01 } : { duration: 0.3, ease: EASE }}
          onClick={() => view !== "phone" && setView("phone")}
          className={cn(
            "shrink-0 overflow-hidden rounded-[26px] border-[5px] border-ink bg-raised shadow-[0_26px_44px_-16px_rgb(22_24_27/0.46)]",
            view === "phone"
              ? "relative z-20 mx-auto w-[216px] sm:absolute sm:w-[162px]"
              : "absolute right-2 bottom-4 z-20 hidden w-[154px] cursor-pointer sm:block",
          )}
        >
          <div aria-hidden="true" className="flex justify-center bg-raised pt-2 pb-1">
            <span className="h-1.5 w-11 rounded-full bg-ink/85" />
          </div>
          <div className="flex items-center justify-between px-3 pb-1.5">
            <span className="font-display text-[0.68rem] font-bold tracking-[0.04em] text-ink uppercase">Kaveri</span>
            <span className="text-[0.65rem] text-slate">≡</span>
          </div>
          <div className="h-[138px] w-full overflow-hidden bg-[#efe4d2] sm:h-[118px]">
            <img
              src="/services/atelier-arch.webp"
              alt=""
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
              className="block size-full object-cover object-center"
            />
          </div>
          <div className="space-y-2 p-3 text-center sm:space-y-1.5 sm:p-2.5">
            <p className="font-display text-[0.8rem] leading-tight font-bold text-ink sm:text-[0.72rem]">Handloom Silks</p>
            <span className="inline-block rounded-full bg-surface px-2.5 py-0.5 text-[0.6rem] font-medium text-ink sm:text-[0.54rem]">
              {offerPill}
            </span>
            <div className="rounded-full bg-champagne py-1.5 text-[0.64rem] font-semibold text-ink sm:py-1 sm:text-[0.58rem]">
              Book Visit
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom miniature wireframe thumbnails — neat 3-column grid on mobile */}
      <div data-piece className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
        {WEB_ARCHES.map((item) => {
          const on = arch === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setArch(item.id)}
              className={cn(
                "flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-[7px] border px-1.5 py-2 transition-colors sm:px-2.5",
                on
                  ? "border-champagne bg-champagne-wash/45 text-ink"
                  : "border-line bg-raised text-slate hover:border-line-strong hover:text-ink",
              )}
            >
              <ArchWireframe id={item.id} />
              <span className="truncate font-mono text-[0.56rem] tracking-[0.02em] sm:text-[0.58rem] sm:tracking-[0.04em]">
                {item.label}
                <span className="hidden sm:inline"> · {item.sub}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   02. APPS & BUSINESS SOFTWARE — 3 Real Workflows
       Both Phone App AND Staff ERP stay visible on mobile (stacked cleanly, never hidden!).
   ========================================================================= */
type AppMode = "erp" | "delivery" | "overview";
const ORDER_STEPS = ["Placed", "Preparing", "Ready", "Picked up"] as const;

function AppsPreview({ still }: { still: boolean }) {
  const [mode, setMode] = useState<AppMode>("erp");
  const [step, setStep] = useState(1);
  const [stopIdx, setStopIdx] = useState(1);
  const uid = useId();

  const advanceErp = () => setStep((s) => (s >= 3 ? 0 : s + 1));
  const advanceStop = () => setStopIdx((s) => (s >= 3 ? 0 : s + 1));
  const stock = step >= 2 ? 17 : 18;

  return (
    <div className="min-w-0 space-y-3.5 sm:space-y-4">
      <div data-piece className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex overflow-x-auto rounded-full border border-line-strong bg-bg p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {(
            [
              { id: "erp", label: "Customer + ERP" },
              { id: "delivery", label: "Delivery App" },
              { id: "overview", label: "Overview" },
            ] as const
          ).map((tab) => {
            const on = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={on}
                onClick={() => setMode(tab.id)}
                className={cn(
                  "relative min-h-8 shrink-0 flex-1 cursor-pointer rounded-full px-3 text-[0.75rem] whitespace-nowrap transition-colors sm:flex-none sm:text-[0.76rem]",
                  on ? "font-semibold text-ink" : "text-ink-soft hover:text-ink",
                )}
              >
                {on ? (
                  <motion.span layoutId={`${uid}-appmode`} transition={still ? { duration: 0.01 } : PILL} className="absolute inset-0 rounded-full bg-champagne" />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {mode === "erp" ? (
          <button type="button" onClick={advanceErp} className="try-cta-bevel min-h-9 w-full cursor-pointer rounded-full bg-champagne px-4 text-[0.78rem] font-medium text-ink hover:bg-champagne-hover sm:min-h-8 sm:w-auto sm:px-3.5 sm:text-[0.76rem]">
            {step === 1 ? "Mark ready" : step === 2 ? "Confirm picked up" : step === 3 ? "Reset" : "Start preparing"}
          </button>
        ) : mode === "delivery" ? (
          <button type="button" onClick={advanceStop} className="try-cta-bevel min-h-9 w-full cursor-pointer rounded-full bg-champagne px-4 text-[0.78rem] font-medium text-ink hover:bg-champagne-hover sm:min-h-8 sm:w-auto sm:px-3.5 sm:text-[0.76rem]">
            {stopIdx >= 3 ? "Reset route" : "Mark stop delivered"}
          </button>
        ) : (
          <span className="text-center font-mono text-[0.64rem] tracking-[0.08em] text-champagne-ink uppercase sm:text-left">Live snapshot</span>
        )}
      </div>

      {/* Stacked Phone + ERP on mobile; overlapping Phone on left edge on sm+ */}
      <div data-piece className="relative flex flex-col gap-4 rounded-[10px] bg-bg p-3 sm:min-h-[296px] sm:flex-row sm:items-center sm:justify-end sm:px-6 sm:py-6">
        {/* Matte-Obsidian Phone — ALWAYS visible on mobile & desktop */}
        <div className="mx-auto w-full max-w-[238px] overflow-hidden rounded-[22px] border-[5px] border-ink bg-raised shadow-[0_20px_38px_-16px_rgb(22_24_27/0.4)] sm:absolute sm:bottom-5 sm:left-3 sm:z-20 sm:mx-0 sm:w-[156px] sm:max-w-none sm:shadow-[0_24px_42px_-16px_rgb(22_24_27/0.46)]">
          <div aria-hidden="true" className="flex justify-center bg-raised pt-1.5 pb-1">
            <span className="h-1.5 w-10 rounded-full bg-ink/85" />
          </div>
          <div className="p-3">
            <div className="flex items-center justify-between text-[0.62rem] text-slate sm:text-[0.58rem]">
              <span className="font-mono uppercase tracking-[0.06em]">
                {mode === "erp" ? "Customer app" : mode === "delivery" ? "Driver app" : "Owner alerts"}
              </span>
              <Bell className="size-3 text-champagne-ink" />
            </div>
            {mode === "erp" ? (
              <>
                <p className="mt-1.5 font-display text-[0.88rem] font-bold text-ink sm:text-[0.82rem]">Order #204</p>
                <ol className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-1">
                  {ORDER_STEPS.map((label, i) => (
                    <li key={label} className="flex items-center gap-1.5 text-[0.7rem] sm:gap-2 sm:text-[0.68rem]">
                      <span className={cn("grid size-4 shrink-0 place-items-center rounded-full border text-[0.54rem]", i <= step ? "border-champagne bg-champagne text-ink" : "border-line-strong text-slate")}>
                        {i <= step ? <Check className="size-2.5" strokeWidth={3} /> : i + 1}
                      </span>
                      <span className={i === step ? "font-semibold text-ink" : "text-ink-soft"}>{label}</span>
                    </li>
                  ))}
                </ol>
              </>
            ) : mode === "delivery" ? (
              <>
                <p className="mt-1.5 font-display text-[0.86rem] font-bold text-ink sm:text-[0.82rem]">
                  {stopIdx >= 3 ? "All delivered" : `Stop ${stopIdx + 1} of 3`}
                </p>
                <p className="mt-1 text-[0.72rem] text-ink-soft sm:text-[0.68rem]">
                  {stopIdx >= 3 ? "Route finished." : "Scan package & navigate."}
                </p>
                <div className="mt-3 rounded-full bg-champagne py-1 text-center text-[0.66rem] font-semibold text-ink sm:text-[0.62rem]">
                  {stopIdx >= 3 ? "Complete ✓" : "Navigate"}
                </div>
              </>
            ) : (
              <>
                <p className="mt-1.5 font-display text-[0.86rem] font-bold text-ink sm:text-[0.82rem]">2 low-stock</p>
                <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-1">
                  <div className="rounded-[4px] bg-champagne-wash px-2 py-1 text-[0.66rem] font-medium text-ink sm:text-[0.64rem]">Butter · 2 kg</div>
                  <div className="rounded-[4px] bg-champagne-wash px-2 py-1 text-[0.66rem] font-medium text-ink sm:text-[0.64rem]">Boxes · 12 left</div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Main Ivory ERP / Operations Panel */}
        <div className="w-full min-w-0 overflow-hidden rounded-[10px] border border-line-strong bg-raised shadow-[0_18px_36px_-22px_rgb(22_24_27/0.22)] sm:ml-24">
          <div className="flex items-center justify-between gap-2 bg-ink px-3.5 py-2.5 text-[#f7f1e6] sm:px-4">
            <span className="truncate font-display text-[0.78rem] font-semibold sm:text-[0.8rem]">
              {mode === "erp" ? "Staff ERP · Stock & Billing" : mode === "delivery" ? "Dispatch Board · Chennai" : "Owner Daily Overview"}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.58rem] tracking-[0.1em] text-[#e8bc76] uppercase">
              <span className="size-1.5 rounded-full bg-[#e8bc76]" />
              Synced
            </span>
          </div>

          <div className="p-3.5 sm:p-4 sm:pl-[86px]">
            {mode === "erp" ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className={cn("rounded-[6px] border p-2.5 transition-colors sm:p-3", step >= 2 ? "border-champagne bg-champagne-wash/75" : "border-line bg-surface/55")}>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] text-slate uppercase">Boxes left</span>
                    <p className="mt-1 font-display text-[1.35rem] leading-none font-bold text-ink tabular sm:text-[1.4rem]">{stock}</p>
                  </div>
                  <div className="rounded-[6px] border border-line bg-surface/55 p-2.5 sm:p-3">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] text-slate uppercase">Billing</span>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-[0.8rem] font-semibold text-ink sm:text-[0.82rem]">
                      <Receipt className="size-3.5 shrink-0 text-champagne-ink" />
                      <span>{step >= 2 ? "Auto-billed" : "Pending"}</span>
                    </p>
                  </div>
                </div>
                <div className="divide-y divide-line rounded-[6px] border border-line bg-bg/50 px-3">
                  <div className="flex items-center justify-between gap-2 py-2 text-[0.78rem]">
                    <span className="truncate font-medium text-ink">#204 · Family Pack</span>
                    <span className="shrink-0 rounded-[4px] bg-champagne-wash px-2 py-0.5 font-mono text-[0.62rem] font-semibold text-ink">{ORDER_STEPS[step]}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2 text-[0.78rem] text-ink-soft">
                    <span>Customer alert</span>
                    <span className="shrink-0 font-medium text-ink">{step >= 2 ? "Sent" : "Queued"}</span>
                  </div>
                </div>
              </div>
            ) : mode === "delivery" ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-[6px] border border-line bg-surface/55 p-2.5 sm:p-3">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] text-slate uppercase">Delivered</span>
                    <p className="mt-1 font-display text-[1.35rem] leading-none font-bold text-ink tabular sm:text-[1.4rem]">{stopIdx}/3</p>
                  </div>
                  <div className="rounded-[6px] border border-line bg-surface/55 p-2.5 sm:p-3">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] text-slate uppercase">Route status</span>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-[0.8rem] font-semibold text-ink sm:text-[0.82rem]">
                      <Route className="size-3.5 shrink-0 text-champagne-ink" />
                      <span>{stopIdx >= 3 ? "Complete" : "On route"}</span>
                    </p>
                  </div>
                </div>
                <div className="divide-y divide-line rounded-[6px] border border-line bg-bg/50 px-3">
                  {["Adyar · 2 packs", "T. Nagar · 4 packs", "Anna Nagar · 1 pack"].map((stop, i) => (
                    <div key={stop} className="flex items-center justify-between gap-2 py-2 text-[0.76rem]">
                      <span className="truncate font-medium text-ink">{stop}</span>
                      <span className={cn("shrink-0 rounded-[4px] px-1.5 py-0.5 font-mono text-[0.6rem] font-semibold", i < stopIdx ? "bg-champagne text-ink" : "border border-line bg-raised text-slate")}>
                        {i < stopIdx ? "Delivered" : "Pending"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {[
                    { k: "Orders", v: "18" },
                    { k: "Low stock", v: "2" },
                    { k: "Bills", v: "3" },
                  ].map((m) => (
                    <div key={m.k} className="rounded-[6px] border border-line bg-surface/55 px-2 py-2.5 text-center sm:p-2.5">
                      <span className="block truncate font-mono text-[0.54rem] tracking-[0.04em] text-slate uppercase">{m.k}</span>
                      <span className="mt-1 block font-display text-[1.18rem] font-bold text-ink tabular sm:text-[1.2rem]">{m.v}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-[6px] border border-line bg-bg/55 px-3 py-2.5 text-[0.78rem] leading-snug text-ink-soft">
                  One calm screen for orders, stock, staff, and expenses — replacing scattered notebooks and Excel files.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   03. AI FOR YOUR BUSINESS — Editorial Live Agent Workspace
       Flat warm canvas (no nested-box soup, no fragile SVG wires, no robot header).
       Segmented spring switcher: Reply · Read bills · Brief me.
   ========================================================================= */
type AiTab = "reply" | "bills" | "brief";

const AI_TABS: { id: AiTab; label: string; icon: LucideIcon }[] = [
  { id: "reply", label: "Reply", icon: MessageSquare },
  { id: "bills", label: "Read bills", icon: FileText },
  { id: "brief", label: "Brief me", icon: TrendingUp },
];

const BILL_ITEMS = [
  { id: "sugar", item: "Raw sugar", qty: "25 kg" },
  { id: "boxes", item: "Carton boxes", qty: "200 pcs" },
  { id: "ghee", item: "Ghee tins", qty: "6 tins" },
] as const;

const LOW_STOCK_ITEMS = [
  { item: "Butter", left: "2 kg left", pct: 20, order: "Order 10 kg" },
  { item: "500 g boxes", left: "12 left", pct: 16, order: "Order 200 pcs" },
] as const;

const REORDER_MESSAGE = "Please send 10 kg butter and 200 × 500 g boxes by Friday morning.";

function AiAgentPreview({ still }: { still: boolean }) {
  const [tab, setTab] = useState<AiTab>("reply");
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);
  const [approvedIds, setApprovedIds] = useState<string[]>(["sugar", "boxes"]);
  const [draftedReorder, setDraftedReorder] = useState(false);
  const [copied, setCopied] = useState(false);
  const uid = useId();

  const toggleBillRow = (id: string) => {
    setApprovedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allApproved = approvedIds.length === BILL_ITEMS.length;

  const toggleApproveAll = () => {
    setApprovedIds(allApproved ? ["sugar", "boxes"] : BILL_ITEMS.map((b) => b.id));
  };

  const copyNote = async () => {
    try {
      await navigator.clipboard.writeText(REORDER_MESSAGE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-w-0 space-y-3.5 sm:space-y-4">
      {/* Control row matching the visual language of 01, 02, 04, 05 */}
      <div data-piece className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex w-full overflow-x-auto rounded-full border border-line-strong bg-bg p-1 [scrollbar-width:none] sm:w-auto [&::-webkit-scrollbar]:hidden">
          {AI_TABS.map((item) => {
            const Icon = item.icon;
            const on = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative inline-flex min-h-8 flex-1 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 text-[0.76rem] whitespace-nowrap transition-colors sm:flex-none",
                  on ? "font-semibold text-ink" : "text-ink-soft hover:text-ink",
                )}
              >
                {on ? (
                  <motion.span
                    layoutId={`${uid}-aitab`}
                    transition={still ? { duration: 0.01 } : PILL}
                    className="absolute inset-0 rounded-full bg-champagne"
                  />
                ) : null}
                <Icon className="relative z-10 size-3.5 shrink-0" strokeWidth={1.9} aria-hidden />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] tracking-[0.08em] text-champagne-ink uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-champagne" />
          Ready 24/7
        </span>
      </div>

      {/* Single calm warm canvas — zero nested-box soup */}
      <div data-piece className="flex min-h-[292px] flex-col justify-between rounded-[10px] bg-bg p-4 sm:min-h-[304px] sm:p-5">
        <AnimatePresence mode="wait" initial={false}>
          {tab === "reply" ? (
            <motion.div
              key="ai-reply"
              initial={still ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={still ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: QUICK, ease: EASE }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 font-mono text-[0.6rem] tracking-[0.08em] text-slate uppercase">
                <span>9:42 pm · Shop closed</span>
                <span className="text-champagne-ink">Replied in seconds</span>
              </div>

              <div className="space-y-3.5">
                {/* Customer message */}
                <div className="flex justify-end">
                  <p className="max-w-[85%] rounded-[14px] rounded-tr-[4px] border border-line bg-raised px-3.5 py-2.5 text-[0.84rem] leading-snug text-ink shadow-[0_1px_2px_rgb(22_24_27/0.04)]">
                    Do you have slots open tomorrow evening?
                  </p>
                </div>

                {/* Agent reply sitting directly on the canvas */}
                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ink text-[#e8bc76]"
                  >
                    <Sparkles className="size-3.5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 flex-1 space-y-2.5 pt-0.5">
                    <p className="max-w-[44ch] text-[0.85rem] leading-relaxed text-ink">
                      Yes — two evening slots are free tomorrow. Pick one to hold your visit:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["6:00 pm", "6:30 pm"].map((slot) => {
                        const chosen = bookedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={chosen}
                            onClick={() => setBookedSlot(slot)}
                            className={cn(
                              "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[0.78rem] font-semibold transition-colors",
                              chosen
                                ? "border-ink bg-ink text-[#f7f1e6]"
                                : "border-line-strong bg-raised text-ink hover:border-champagne",
                            )}
                          >
                            {chosen ? (
                              <Check className="size-3.5 text-[#e8bc76]" strokeWidth={2.5} aria-hidden />
                            ) : (
                              <Clock className="size-3.5 text-champagne-ink" strokeWidth={2} aria-hidden />
                            )}
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Dynamic 2nd turn when visitor chooses a slot */}
                <AnimatePresence initial={false}>
                  {bookedSlot ? (
                    <motion.div
                      key={bookedSlot}
                      initial={still ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: QUICK, ease: EASE }}
                      className="space-y-3 pt-1"
                    >
                      <div className="flex justify-end">
                        <p className="rounded-[14px] rounded-tr-[4px] border border-line bg-raised px-3.5 py-2 text-[0.82rem] font-medium text-ink shadow-[0_1px_2px_rgb(22_24_27/0.04)]">
                          {bookedSlot} works for me.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[9px] border border-champagne/65 bg-champagne-wash/70 px-3.5 py-2.5 text-[0.8rem] text-ink">
                        <div className="flex items-center gap-2">
                          <Check className="size-4 shrink-0 text-champagne-ink" strokeWidth={2.4} aria-hidden />
                          <span>
                            <span className="font-semibold">Held for tomorrow, {bookedSlot}.</span>{" "}
                            <span className="text-ink-soft">Added to your calendar.</span>
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setBookedSlot(null)}
                          className="inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1 font-mono text-[0.62rem] font-medium tracking-[0.06em] text-champagne-ink uppercase underline underline-offset-2"
                        >
                          <RotateCcw className="size-3" aria-hidden />
                          Reset
                        </button>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : tab === "bills" ? (
            <motion.div
              key="ai-bills"
              initial={still ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={still ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: QUICK, ease: EASE }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 font-mono text-[0.6rem] tracking-[0.08em] text-slate uppercase">
                <span>Paper bill photo · Extracted</span>
                <span className="text-champagne-ink tabular">{approvedIds.length} / {BILL_ITEMS.length} added</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-[0.84fr_auto_1.16fr] sm:items-center">
                {/* Tactile paper supplier bill slip */}
                <div className="relative rounded-[6px] border border-dashed border-line-strong bg-raised px-3.5 py-3 shadow-[0_8px_20px_-14px_rgb(22_24_27/0.2)] sm:-rotate-1">
                  <div className="flex items-center justify-between border-b border-dashed border-line pb-2">
                    <span className="font-mono text-[0.58rem] font-semibold tracking-[0.1em] text-ink uppercase">Bill #412</span>
                    <span className="rounded-[3px] border border-champagne/65 px-1.5 py-0.5 font-mono text-[0.52rem] tracking-[0.08em] text-champagne-ink uppercase">
                      Scanned
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 font-mono text-[0.68rem] text-ink-soft">
                    {BILL_ITEMS.map((b) => (
                      <li key={b.id} className="flex items-center justify-between gap-2">
                        <span className="truncate">{b.item}</span>
                        <span className="shrink-0 tabular">{b.qty}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Flow cue (clean icon, never breaks) */}
                <div className="flex justify-center text-champagne-ink" aria-hidden="true">
                  <ArrowDown className="size-4 sm:hidden" strokeWidth={2} />
                  <ArrowRight className="hidden size-4 sm:block" strokeWidth={2} />
                </div>

                {/* Clean hairline ledger rows — click any row to approve/uncheck */}
                <div className="min-w-0">
                  <div className="divide-y divide-line border-y border-line">
                    {BILL_ITEMS.map((row) => {
                      const ok = approvedIds.includes(row.id);
                      return (
                        <button
                          key={row.id}
                          type="button"
                          aria-pressed={ok}
                          onClick={() => toggleBillRow(row.id)}
                          className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-1 py-2 text-left transition-colors hover:bg-surface/60"
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={cn(
                                "grid size-5 shrink-0 place-items-center rounded-full border transition-colors",
                                ok ? "border-champagne bg-champagne text-ink" : "border-line-strong bg-raised text-transparent",
                              )}
                            >
                              <Check className="size-3" strokeWidth={3} aria-hidden />
                            </span>
                            <span className="truncate text-[0.82rem] font-medium text-ink">{row.item}</span>
                          </span>
                          <span className="shrink-0 font-mono text-[0.72rem] text-ink-soft tabular">{row.qty}</span>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={toggleApproveAll}
                    className={cn(
                      "mt-3 flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-[0.78rem] font-semibold transition-colors",
                      allApproved
                        ? "border border-line-strong bg-raised text-ink hover:border-champagne"
                        : "try-cta-bevel bg-champagne text-ink hover:bg-champagne-hover",
                    )}
                  >
                    {allApproved ? (
                      <>
                        <Check className="size-3.5 text-champagne-ink" strokeWidth={2.5} aria-hidden />
                        Added to stock — Reset
                      </>
                    ) : (
                      "Approve & add all 3"
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ai-brief"
              initial={still ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={still ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: QUICK, ease: EASE }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 font-mono text-[0.6rem] tracking-[0.08em] text-slate uppercase">
                <span>Morning brief</span>
                <span className="text-champagne-ink">From your records</span>
              </div>

              <p className="font-display text-[0.98rem] font-semibold tracking-[-0.015em] text-ink">
                “What is running low before the weekend?”
              </p>

              {/* Hairline low-stock rows with subtle visual proportion bars */}
              <div className="divide-y divide-line border-y border-line">
                {LOW_STOCK_ITEMS.map((entry) => (
                  <div key={entry.item} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-3">
                    <div className="min-w-0">
                      <span className="text-[0.84rem] font-semibold text-ink">{entry.item}</span>
                      <span className="ml-2 font-mono text-[0.7rem] text-champagne-ink tabular">{entry.left}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[0.66rem] text-slate">{entry.order}</span>
                    <div className="col-span-2 h-1.5 overflow-hidden rounded-full bg-surface" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-champagne"
                        style={{ width: `${entry.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <AnimatePresence initial={false}>
                {draftedReorder ? (
                  <motion.div
                    initial={still ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: QUICK, ease: EASE }}
                    className="flex flex-col gap-2.5 rounded-[9px] border border-champagne/65 bg-raised px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <p className="text-[0.8rem] leading-snug text-ink">{REORDER_MESSAGE}</p>
                    <button
                      type="button"
                      onClick={copyNote}
                      className="inline-flex min-h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line-strong bg-bg px-3 text-[0.72rem] font-medium text-ink transition-colors hover:border-champagne"
                    >
                      {copied ? (
                        <>
                          <Check className="size-3.5 text-champagne-ink" strokeWidth={2.5} aria-hidden />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="size-3" aria-hidden />
                          Copy
                        </>
                      )}
                    </button>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setDraftedReorder((v) => !v)}
                className={cn(
                  "flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-[0.8rem] font-semibold transition-colors",
                  draftedReorder
                    ? "border border-line-strong bg-raised text-ink hover:border-champagne"
                    : "try-cta-bevel bg-champagne text-ink hover:bg-champagne-hover",
                )}
              >
                {draftedReorder ? "Hide reorder draft" : "Draft reorder note"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet single-line trust footer */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-line pt-3 font-mono text-[0.58rem] tracking-[0.07em] text-slate uppercase">
          <span>Works 24/7</span>
          <span aria-hidden="true">·</span>
          <span>You approve changes</span>
          <span aria-hidden="true">·</span>
          <span>Uses only your records</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   04. DESIGN & BRANDING — 3 Brand Directions × 3 Tactile Pieces
   ========================================================================= */
type BrandTheme = "obsidian" | "editorial" | "minimal";

const BRAND_THEMES: Record<
  BrandTheme,
  { label: string; swatches: [string, string, string]; cardBg: string; cardText: string; cardSub: string; posterBg: string; socialBg: string }
> = {
  obsidian: {
    label: "Obsidian Foil",
    swatches: ["#16181b", "#c68b40", "#f3e6cf"],
    cardBg: "try-obsidian-surface text-[#f7f1e6] border-[#d8a254]/45",
    cardText: "text-[#f7f1e6]",
    cardSub: "text-[#d8cbb3]",
    posterBg: "bg-raised border-line-strong",
    socialBg: "bg-champagne-wash/80 border-champagne/50",
  },
  editorial: {
    label: "Warm Sand",
    swatches: ["#2c241b", "#b87a30", "#ede0c8"],
    cardBg: "bg-[#2c241b] text-[#f7f1e6] border-[#c68b40]/50",
    cardText: "text-[#f7f1e6]",
    cardSub: "text-[#dccab0]",
    posterBg: "bg-[#efe2ca] border-[#d6c2a0]",
    socialBg: "bg-raised border-champagne/50",
  },
  minimal: {
    label: "Crisp Ivory",
    swatches: ["#16181b", "#8a5f24", "#fdfaf4"],
    cardBg: "bg-raised text-ink border-ink/80",
    cardText: "text-ink",
    cardSub: "text-ink-soft",
    posterBg: "bg-surface border-line-strong",
    socialBg: "bg-bg border-line-strong",
  },
};

function DesignPreview({ still }: { still: boolean }) {
  const [theme, setTheme] = useState<BrandTheme>("obsidian");
  const [focus, setFocus] = useState<"card" | "poster" | "social">("poster");
  const uid = useId();
  const t = BRAND_THEMES[theme];

  return (
    <div className="min-w-0 space-y-3.5 rounded-[10px] bg-bg p-3.5 sm:space-y-4 sm:p-5">
      <div data-piece className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex overflow-x-auto rounded-full border border-line-strong bg-raised p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {(["obsidian", "editorial", "minimal"] as const).map((id) => {
            const on = theme === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => setTheme(id)}
                className={cn(
                  "relative min-h-8 shrink-0 cursor-pointer rounded-full px-3 text-[0.75rem] whitespace-nowrap transition-colors sm:text-[0.76rem]",
                  on ? "font-semibold text-ink" : "text-ink-soft hover:text-ink",
                )}
              >
                {on ? (
                  <motion.span layoutId={`${uid}-brandtheme`} transition={still ? { duration: 0.01 } : PILL} className="absolute inset-0 rounded-full bg-champagne" />
                ) : null}
                <span className="relative z-10">{BRAND_THEMES[id].label}</span>
              </button>
            );
          })}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {t.swatches.map((c) => (
            <span key={c} className="size-4 rounded-[3px] border border-line-strong" style={{ background: c }} />
          ))}
        </div>
      </div>

      {/* 3-piece tactile Brand Kit (compact height on mobile so all 3 stay visible together) */}
      <div data-piece className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
        <button
          type="button"
          onClick={() => setFocus("card")}
          className={cn(
            "relative flex min-h-[118px] cursor-pointer flex-col justify-between rounded-[9px] border p-3.5 text-left transition-[transform,border-color,box-shadow] duration-200 ease-out-quart sm:min-h-[176px] sm:p-4",
            t.cardBg,
            focus === "card" ? "ring-1 ring-champagne shadow-[0_14px_26px_-16px_rgb(22_24_27/0.4)] sm:-translate-y-1" : "opacity-85 hover:opacity-100",
          )}
        >
          <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-champagne/55" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-champagne/55" />
          <div className="flex items-center justify-between">
            <span className={cn("grid size-8 place-items-center rounded-full border font-display text-[0.72rem] font-bold", theme === "minimal" ? "border-ink bg-ink text-[#f2d6a0]" : "border-[#e8bc76]/60 bg-[#16181b]/70 text-[#e8bc76]")}>
              NV
            </span>
            <span className={cn("font-mono text-[0.58rem] tracking-[0.12em] uppercase", theme === "minimal" ? "text-champagne-ink" : "text-[#e8bc76]")}>Card</span>
          </div>
          <div>
            <p className={cn("font-display text-[0.98rem] leading-tight font-bold", t.cardText)}>Nila Veda</p>
            <p className={cn("mt-0.5 text-[0.72rem] leading-snug", t.cardSub)}>Cold-pressed oils &amp; spices</p>
            <p className={cn("mt-0.5 font-mono text-[0.58rem] tracking-[0.08em] uppercase", t.cardSub)}>Chennai</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setFocus("poster")}
          className={cn(
            "relative flex min-h-[118px] cursor-pointer flex-col justify-between overflow-hidden rounded-[9px] border p-3.5 text-left transition-[transform,border-color,box-shadow] duration-200 ease-out-quart sm:min-h-[176px] sm:p-4",
            t.posterBg,
            focus === "poster" ? "border-champagne shadow-[0_14px_26px_-16px_rgb(94_60_18/0.28)] sm:-translate-y-1" : "opacity-85 hover:opacity-100",
          )}
        >
          <span aria-hidden="true" className="pointer-events-none absolute -right-7 -bottom-7 size-24 rounded-full border border-champagne/35 bg-champagne/10" />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[0.58rem] tracking-[0.12em] text-champagne-ink uppercase">Poster</span>
            <span className="size-2 rounded-full bg-champagne" />
          </div>
          <div className="relative">
            <p className="font-display text-[1rem] leading-[1.12] font-bold text-ink">Grand Opening Saturday</p>
            <p className="mt-1 text-[0.72rem] leading-snug text-ink-soft">Anna Nagar · Tasting &amp; gift packs</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setFocus("social")}
          className={cn(
            "relative flex min-h-[118px] cursor-pointer flex-col justify-between rounded-[9px] border p-3.5 text-left transition-[transform,border-color,box-shadow] duration-200 ease-out-quart sm:min-h-[176px] sm:p-4",
            t.socialBg,
            focus === "social" ? "border-champagne shadow-[0_14px_26px_-16px_rgb(94_60_18/0.28)] sm:-translate-y-1" : "opacity-85 hover:opacity-100",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="grid size-7 place-items-center rounded-full bg-ink font-display text-[0.65rem] font-bold text-[#e8bc76]">NV</span>
            <span className="font-mono text-[0.58rem] tracking-[0.12em] text-champagne-ink uppercase">Social</span>
          </div>
          <div>
            <p className="font-display text-[0.95rem] leading-tight font-bold text-ink">Fresh Cold-Pressed Oils</p>
            <span className="mt-1.5 inline-block rounded-[4px] bg-ink px-2.5 py-0.5 font-mono text-[0.56rem] tracking-[0.08em] text-[#f2d6a0] uppercase">
              Shop now
            </span>
          </div>
        </button>
      </div>

      <div data-piece className="rounded-[7px] border border-line bg-raised px-3.5 py-2.5 text-[0.82rem] text-ink-soft">
        <span className="font-semibold text-ink capitalize">{focus}: </span>
        {focus === "card"
          ? "Print-ready visiting card matching your exact colours and emblem."
          : focus === "poster"
            ? "Launch & festival posters built from the same grid so every campaign stays cohesive."
            : "Social templates your team can reuse without losing your brand look."}
      </div>
    </div>
  );
}

/* =========================================================================
   05. SEO OPTIMIZATION — Visual Map Grid + Rich Snippet + Site Tree
   ========================================================================= */
function SeoPreview({ still }: { still: boolean }) {
  const [after, setAfter] = useState(true);
  const uid = useId();

  return (
    <div className="min-w-0 space-y-3.5 rounded-[10px] bg-bg p-3.5 sm:space-y-4 sm:p-5">
      <div data-piece className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex rounded-full border border-line-strong bg-raised p-1">
          {[false, true].map((val) => {
            const on = after === val;
            return (
              <button
                key={String(val)}
                type="button"
                aria-pressed={on}
                onClick={() => setAfter(val)}
                className={cn(
                  "relative min-h-8 cursor-pointer rounded-full px-4 text-[0.78rem] transition-colors",
                  on ? "font-semibold text-ink" : "text-ink-soft hover:text-ink",
                )}
              >
                {on ? (
                  <motion.span layoutId={`${uid}-seo`} transition={still ? { duration: 0.01 } : PILL} className="absolute inset-0 rounded-full bg-champagne" />
                ) : null}
                <span className="relative z-10">{val ? "After" : "Before"}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[0.62rem] tracking-[0.08em] text-slate uppercase">
          {after ? "Set up & readable" : "Not set up yet"}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={String(after)}
          initial={still ? false : { opacity: 0.35, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE }}
          className="grid gap-3 sm:grid-cols-2"
        >
          <div className={cn("min-w-0 overflow-hidden rounded-[9px] border", after ? "border-champagne/75 bg-raised" : "border-dashed border-line-strong bg-surface/55")}>
            <div className={cn("relative h-[88px] w-full overflow-hidden border-b border-line", after ? "try-map-grid" : "bg-surface/80")}>
              <svg viewBox="0 0 280 88" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
                {after ? (
                  <>
                    <path d="M 0 56 L 90 48 L 190 62 L 280 38" fill="none" stroke="#c68b40" strokeOpacity="0.35" strokeWidth="2.2" />
                    <path d="M 140 0 L 130 88" fill="none" stroke="#8a5f24" strokeOpacity="0.22" strokeWidth="1.4" />
                    <circle cx="135" cy="46" r="18" fill="#c68b40" fillOpacity="0.16" stroke="#8a5f24" strokeOpacity="0.3" strokeWidth="0.9" />
                    <circle cx="135" cy="46" r="8" fill="#16181b" stroke="#e8bc76" strokeWidth="1.6" />
                    <circle cx="135" cy="46" r="2.6" fill="#e8bc76" />
                  </>
                ) : (
                  <circle cx="140" cy="44" r="14" fill="none" stroke="#b8aa93" strokeDasharray="3 3" strokeWidth="1.4" />
                )}
              </svg>
            </div>
            <div className="p-3.5">
              <p className={cn("font-display text-[0.94rem] font-bold", after ? "text-ink" : "text-slate")}>
                {after ? "Kaveri Textiles" : "Listing not set up"}
              </p>
              <p className="mt-0.5 text-[0.76rem] text-ink-soft">
                {after ? "Open 10 am – 8:30 pm · Chennai" : "Customers nearby can't find hours or phone"}
              </p>
              {after ? (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="inline-flex min-h-8 items-center gap-1 rounded-[4px] bg-champagne px-2.5 py-1 text-[0.72rem] font-semibold text-ink"><Phone className="size-3" />Call</span>
                  <span className="inline-flex min-h-8 items-center gap-1 rounded-[4px] border border-line-strong bg-bg px-2.5 py-1 text-[0.72rem] font-medium text-ink"><Navigation className="size-3 text-champagne-ink" />Directions</span>
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <div className={cn("rounded-[9px] border p-3.5", after ? "border-line-strong bg-raised" : "border-dashed border-line-strong bg-surface/55")}>
              <div className="flex items-center gap-1.5 font-mono text-[0.6rem] tracking-[0.08em] uppercase">
                <Search className={cn("size-3", after ? "text-champagne-ink" : "text-slate")} />
                <span className={after ? "text-champagne-ink" : "text-slate"}>Search snippet</span>
              </div>
              <p className={cn("mt-1.5 text-[0.86rem] font-semibold", after ? "text-ink" : "text-slate")}>
                {after ? "Kaveri Textiles — Handloom Silks" : "Untitled page"}
              </p>
              <p className="mt-1 text-[0.74rem] leading-snug text-ink-soft">
                {after
                  ? "Pure silk sarees & custom tailoring in Chennai. Visit the store or enquire online."
                  : "Hard for search engines to read what you sell."}
              </p>
            </div>

            <div className={cn("rounded-[9px] border p-3", after ? "border-line-strong bg-raised" : "border-dashed border-line-strong bg-surface/55")}>
              <div className="flex items-center gap-1.5 font-mono text-[0.58rem] tracking-[0.08em] text-slate uppercase">
                <Globe className={cn("size-3", after ? "text-champagne-ink" : "text-slate")} />
                <span>Site structure</span>
              </div>
              {after ? (
                <div className="mt-2 space-y-1.5 text-center text-[0.68rem]">
                  <span className="inline-block rounded-[4px] bg-ink px-2.5 py-0.5 font-medium text-[#f7f1e6]">Home</span>
                  <div className="mx-auto h-2 w-px bg-champagne" />
                  <div className="grid grid-cols-3 gap-1.5">
                    {["Sarees", "Tailoring", "Visit"].map((p) => (
                      <span key={p} className="truncate rounded-[4px] border border-champagne/60 bg-champagne-wash/70 px-1 py-0.5 font-medium text-ink">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="mt-2 rounded-[4px] border border-dashed border-line-strong py-2 text-center text-[0.7rem] text-slate">
                  One cluttered page
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
