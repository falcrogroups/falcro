"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, Check, Lock } from "lucide-react";
import { initials, type Business } from "@/lib/demo";
import { cn } from "@/lib/utils";
import Spotlight from "../spotlight";
import { Banner, ItemArt } from "./business-art";
import { SampleNote, StageHead } from "./stage-head";

/*
  Stage 2 ("Convert visitors"): Warm Ivory boutique storefront tied to Falcro's Websites & Apps services.
  Pairs the cropped architectural facade hero with bespoke miniature item thumbnails so every row feels rich & real.
  The last two rows never change height; #try-order-from marks where the travelling OrderDot departs.
*/

const DOUBLE_CLICK = 500; // ms
const MAIN_BUTTON =
  "try-cta-bevel h-[54px] w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-champagne px-4 text-[14.5px] font-medium tracking-[0.005em] text-ink transition-[background-color,box-shadow,transform] hover:bg-champagne-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink";

export default function Website({
  b,
  name,
  item,
  sent,
  waiting,
  arrived,
  onItem,
  onSend,
  onSee,
  onReset,
}: {
  b: Business;
  name: string;
  item: number;
  sent: boolean;
  waiting: boolean; // sent, but the owner's list is not in sight yet
  arrived: boolean;
  onItem: (i: number) => void;
  onSend: () => void;
  onSee: () => void;
  onReset: () => void;
}) {
  const monogram = initials(name) || "S";
  const buttonRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);
  const sentAt = useRef(0);
  const pendingFocus = useRef<"confirm" | "button" | null>(null);

  useEffect(() => {
    if (sent && pendingFocus.current === "confirm") {
      pendingFocus.current = null;
      confirmRef.current?.focus({ preventScroll: true });
    } else if (!sent && pendingFocus.current === "button") {
      pendingFocus.current = null;
      buttonRef.current?.focus({ preventScroll: true });
    }
  }, [sent]);

  const handleSend = () => {
    sentAt.current = performance.now();
    pendingFocus.current = "confirm";
    onSend();
  };

  // new buttons take the order button's place, so the second half of a double click must not press them
  const tooSoon = () => performance.now() - sentAt.current < DOUBLE_CLICK;

  const handleSee = () => {
    if (tooSoon()) return;
    // this button goes once the order sets off, so keep the keyboard's place beside it
    confirmRef.current?.focus({ preventScroll: true });
    onSee();
  };

  const handleReset = () => {
    if (tooSoon()) return;
    pendingFocus.current = "button";
    onReset();
  };

  const selected = b.items[item] ?? b.items[0];

  return (
    <article className="flex min-w-0 flex-col">
      <StageHead n={2} name="Convert visitors" tag="Websites · Apps">
        {b.words.website}
      </StageHead>

      <figure className="mt-4 flex min-w-0 flex-1 flex-col justify-between">
        <SampleNote tone="editorial">{b.words.caption}</SampleNote>
        <Spotlight className="group flex min-w-0 flex-1 flex-col overflow-hidden rounded-[10px] border border-line-strong bg-raised shadow-[0_1px_2px_rgb(22_24_27/0.04),0_22px_44px_-24px_rgb(60_40_10/0.26)]">
          {/* Browser chrome showing the business name only — never a fabricated domain */}
          <div className="relative z-10 flex min-w-0 items-center justify-between gap-2.5 border-b border-line bg-surface/90 px-3.5 py-2.5">
            <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="size-2 rounded-full bg-line-strong" />
              ))}
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[5px] border border-line bg-raised px-2.5 py-1 text-[12.5px] text-ink">
              <Lock className="size-3 shrink-0 text-champagne-ink" strokeWidth={2} aria-hidden="true" />
              <span className="min-w-0 truncate font-medium">{name}</span>
            </div>
            <span aria-hidden="true" className="hidden shrink-0 font-mono text-[0.64rem] tracking-[0.1em] text-slate uppercase sm:inline">
              Storefront
            </span>
          </div>

          <Banner id={b.id} />

          <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex min-w-0 items-start gap-3 border-b border-line pb-3.5">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-[6px] border border-champagne/45 bg-ink font-display text-[13px] font-bold text-[#e8bc76]"
                >
                  {monogram}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[17px] leading-snug font-bold tracking-[-0.015em] [overflow-wrap:anywhere] text-ink">
                    {name}
                  </p>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-ink-soft">{b.tagline}</p>
                </div>
              </div>

              {/* Selectable storefront items with bespoke miniature thumbnails */}
              <fieldset className="mt-3.5 flex min-w-0 flex-1 flex-col">
                <legend className="sr-only">Choose one</legend>
                <p
                  aria-hidden="true"
                  className="mb-2.5 font-mono text-[0.68rem] font-medium tracking-[0.12em] text-slate uppercase"
                >
                  Choose one
                </p>
                <div className="grid min-w-0 flex-1 gap-2">
                  {b.items.map((it, i) => {
                    const checked = item === i;
                    return (
                      <label key={it.name} className={cn("grid min-w-0", sent ? "cursor-default" : "cursor-pointer")}>
                        <input
                          type="radio"
                          name="try-website-item"
                          value={i}
                          checked={checked}
                          disabled={sent}
                          onChange={() => onItem(i)}
                          className="peer sr-only"
                        />
                        <span
                          className={cn(
                            "flex min-h-[60px] items-center justify-between gap-3 rounded-[6px] border px-3 py-2.5 transition-[background-color,border-color,box-shadow]",
                            "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink",
                            checked
                              ? "border-champagne bg-champagne-wash/75 font-medium text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.55)]"
                              : "border-line bg-bg/65 text-ink hover:border-line-strong hover:bg-champagne-wash/30",
                            sent && !checked && "opacity-55",
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <ItemArt id={b.id} index={i} active={checked} />
                            <span className="min-w-0">
                              <span className="block truncate text-[14.5px] leading-snug">{it.name}</span>
                              <span className="block font-mono text-[0.64rem] tracking-[0.08em] text-slate uppercase tabular">
                                Option 0{i + 1}
                              </span>
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2.5">
                            {it.price ? (
                              <span className="font-mono text-[13.5px] font-medium text-ink tabular">
                                {it.price}
                              </span>
                            ) : null}
                            <span
                              aria-hidden="true"
                              className={cn(
                                "grid size-4 shrink-0 place-items-center rounded-full border transition",
                                checked ? "border-champagne bg-champagne" : "border-line-strong bg-raised",
                              )}
                            >
                              {checked ? <span className="size-1.5 rounded-full bg-ink" /> : null}
                            </span>
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2.5 pt-1">
              {!sent ? (
                <>
                  <div className="flex h-12 items-center justify-between gap-3 rounded-[6px] border border-line bg-surface/75 px-3.5 text-[13.5px]">
                    <span className="font-mono text-[0.7rem] tracking-[0.08em] text-slate uppercase">Selected</span>
                    <span className="flex min-w-0 font-medium text-ink tabular">
                      <span className="truncate">{selected.name}</span>
                      {selected.price ? <span className="shrink-0 font-mono text-[13px] whitespace-pre"> · {selected.price}</span> : null}
                    </span>
                  </div>
                  <button
                    ref={buttonRef}
                    id="try-order-from"
                    type="button"
                    onClick={handleSend}
                    className={cn(MAIN_BUTTON, "flex")}
                  >
                    <span>{b.action}</span>
                    <ArrowRight className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </button>
                </>
              ) : (
                <>
                  <div
                    ref={confirmRef}
                    id="try-order-from"
                    tabIndex={-1}
                    className="flex h-12 items-center justify-between gap-2 rounded-[6px] border border-champagne bg-champagne-wash/85 pr-1.5 pl-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <span className="inline-flex items-center gap-2 text-[14px] font-medium text-ink">
                      <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-champagne text-ink">
                        <Check className="size-3" strokeWidth={2.75} />
                      </span>
                      {b.sentLine}
                    </span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-9 shrink-0 cursor-pointer rounded-[4px] px-2.5 text-[13px] font-medium text-ink underline decoration-champagne underline-offset-[0.28em] transition hover:text-champagne-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
                    >
                      Try again
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleSee}
                    className={cn(MAIN_BUTTON, "flex px-2 max-sm:text-[14px]", !waiting && "lg:hidden")}
                  >
                    <span>See it on the owner&apos;s screen</span>
                    <ArrowDown className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </button>
                  {!waiting ? (
                    <p className="hidden h-[54px] items-center justify-center gap-2 rounded-[6px] border border-line bg-surface/60 text-[13.5px] text-ink-soft lg:flex">
                      {arrived ? "Now on the owner's screen" : "On its way"}
                      <ArrowRight className="size-4 shrink-0 text-champagne-ink" strokeWidth={1.75} aria-hidden="true" />
                    </p>
                  ) : null}
                </>
              )}
            </div>
          </div>
        </Spotlight>
      </figure>
    </article>
  );
}
