"use client";

import { AnimatePresence, motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { initials, type Business, type Row } from "@/lib/demo";
import { useStill } from "@/lib/use-still";
import { cn } from "@/lib/utils";
import { SampleNote, StageHead } from "./stage-head";
import { EASE, PILL } from "@/lib/motion";

/*
  Stage 3 ("Scale operations"): Luminous warm-ivory executive console paired with a single crisp obsidian top bar
  so it reads cleanly as the owner's operational screen without overwhelming the cream page or muddying the bronze palette.
  Fixed 4-row ledger prevents layout shift when an order arrives.
*/
export default function Owner({
  b,
  name,
  rows,
  count,
  arrived,
  question,
  onAsk,
}: {
  b: Business;
  name: string;
  rows: Row[];
  count: number;
  arrived: boolean;
  question: number;
  onAsk: (i: number) => void;
}) {
  const reduce = useStill();
  const activeAnswer = b.questions[question]?.a ?? "";

  return (
    <article id="try-owner" className="flex min-w-0 flex-col">
      <StageHead n={3} name="Scale operations" tag="Software · AI">
        {b.words.owner}
      </StageHead>

      <figure className="mt-4 flex min-w-0 flex-1 flex-col justify-between">
        <SampleNote tone="editorial">
          The owner&apos;s own screen. The names and numbers are invented.
        </SampleNote>
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[10px] border border-line-strong bg-raised shadow-[0_1px_2px_rgb(20_24_31/0.04),0_18px_36px_-22px_rgb(20_24_31/0.18)]">
          {/* Sleek single obsidian header strip — visually separates Owner Console from Customer Storefront */}
          <div className="flex min-h-[46px] min-w-0 items-center justify-between gap-3 border-b border-obsidian-line bg-obsidian px-4 py-2.5 text-on-dark">
            <p className="min-w-0 truncate font-display text-[13.5px] font-semibold tracking-[0.015em] text-on-dark">
              {name}
            </p>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-sans text-[0.7rem] font-medium tracking-[0.06em] text-on-dark-gold uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-on-dark-gold" />
              Owner console
            </span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
            {/* Dual live metric tiles (100% real state, zero invented metrics) */}
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2.5">
              <div
                className={cn(
                  "relative flex items-center justify-between gap-3 overflow-hidden rounded-[6px] border px-3.5 py-3 transition-[background-color,border-color] duration-300",
                  arrived
                    ? "border-champagne bg-champagne-wash"
                    : "border-line bg-surface/65",
                )}
              >
                {arrived && !reduce ? (
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 1.05, ease: EASE }}
                    className="pointer-events-none absolute inset-0 bg-champagne/25 ring-1 ring-inset ring-champagne"
                  />
                ) : null}
                <span className="relative text-[13px] leading-snug text-ink-soft">{b.counter.label}</span>
                <span className="relative inline-flex min-w-[2.2ch] justify-end overflow-hidden py-0.5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={`${b.id}-${count}`}
                      initial={reduce || !arrived ? false : { opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.18, ease: EASE }}
                      className="inline-block font-display text-[1.45rem] leading-none font-bold text-ink tabular"
                    >
                      {count}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>

              <div className="flex min-w-[88px] flex-col justify-center rounded-[6px] border border-line bg-surface/45 px-3 py-2.5">
                <span className="font-sans text-[0.7rem] font-medium tracking-[0.05em] text-slate uppercase whitespace-nowrap">
                  In queue
                </span>
                <span className="mt-0.5 font-display text-[1.25rem] leading-none font-bold text-ink tabular">
                  {rows.length}
                </span>
              </div>
            </div>

            {/* Orders / appointments ledger (fixed 4-row space so nothing jumps, flush hairline ledger avoids nested card borders) */}
            <div className="min-w-0">
              <div className="mb-2 flex items-center justify-between gap-3">
                <h4 id="try-order-to" className="font-display text-[15.5px] font-bold tracking-[-0.01em] text-ink">
                  {b.ownerTitle}
                </h4>
                <span className="font-sans text-[0.7rem] font-medium tracking-[0.06em] text-slate uppercase">
                  Live queue
                </span>
              </div>

              <ul
                id="try-owner-list"
                className="-mx-4 grid min-h-[244px] grid-rows-4 divide-y divide-line border-y border-line-strong bg-raised sm:-mx-5"
              >
                {rows.map((r) => {
                  const isNew = r.who === "You" && r.state === "New";
                  const badge = initials(r.who) || r.who[0] || "C";
                  return (
                    <motion.li
                      key={`${b.id}-${r.who}-${r.state === "New" ? "new" : "base"}`}
                      layout={reduce ? false : "position"}
                      initial={isNew && !reduce ? { opacity: 0, y: -6 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : isNew
                            ? { duration: 0.3, ease: EASE }
                            : { duration: 0.32, ease: EASE }
                      }
                      className={cn(
                        "relative flex min-h-[58px] min-w-0 items-center justify-between gap-3 overflow-hidden px-3.5 py-2.5",
                        isNew ? "z-10 bg-champagne-wash/80" : "z-0 bg-raised",
                      )}
                    >
                      {isNew && !reduce ? (
                        <motion.span
                          aria-hidden="true"
                          initial={{ opacity: 1 }}
                          animate={{ opacity: 0 }}
                          transition={{ duration: 1.05, ease: EASE }}
                          className="pointer-events-none absolute inset-0 bg-champagne/28 ring-1 ring-inset ring-champagne"
                        />
                      ) : null}
                      <span className="relative flex min-w-0 flex-1 items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "grid size-7 shrink-0 place-items-center rounded-full border font-sans text-[0.7rem] font-semibold",
                            isNew
                              ? "border-champagne bg-champagne text-ink"
                              : "border-line-strong bg-surface text-ink",
                          )}
                        >
                          {badge}
                        </span>
                        <span className="min-w-0 flex-1 text-[13.5px] leading-snug">
                          <span className="block truncate font-semibold text-ink">{r.who}</span>
                          <span className="block truncate text-[12.5px] text-ink-soft">{r.what}</span>
                        </span>
                      </span>
                      <span
                        className={cn(
                          "relative shrink-0 rounded-[4px] px-2 py-0.5 font-mono text-[0.7rem] tracking-[0.04em]",
                          isNew
                            ? "bg-champagne font-semibold text-ink"
                            : "border border-line-strong bg-surface/75 text-ink-soft",
                        )}
                      >
                        {r.state}
                      </span>
                    </motion.li>
                  );
                })}

                {!arrived ? (
                  <li
                    key={`${b.id}-waiting`}
                    className="flex min-h-[58px] min-w-0 items-center justify-center gap-2.5 bg-bg/70 px-3.5 py-2.5 text-center text-[13px] leading-snug text-slate"
                  >
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-champagne" />
                    <span>{b.words.waiting}</span>
                  </li>
                ) : null}
              </ul>
            </div>

            {/* Prepared assistant answers (zero network calls, crisp light drawer) */}
            <div className="min-w-0 border-t border-line pt-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="grid size-6 shrink-0 place-items-center rounded-[5px] border border-champagne/40 bg-champagne-wash text-champagne-ink"
                  >
                    <Sparkles className="size-3.5" strokeWidth={1.9} />
                  </span>
                  <span className="text-[14px] font-semibold text-ink">
                    Example answers
                  </span>
                </div>
                <span className="font-sans text-[0.7rem] font-medium tracking-[0.06em] text-slate uppercase">
                  Assistant
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-snug text-ink-soft">
                Your assistant answers customers for you. Tap a question.
              </p>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {b.questions.map((q, i) => {
                  const active = i === question;
                  return (
                    <button
                      key={q.q}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onAsk(i)}
                      className={cn(
                        "relative min-h-11 cursor-pointer rounded-[6px] border px-3 py-2 text-left text-[13px] leading-snug transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                        active
                          ? "border-champagne font-medium text-ink"
                          : "border-line-strong bg-bg/65 text-ink-soft hover:border-champagne/70 hover:text-ink",
                      )}
                    >
                      {active && !reduce ? (
                        <motion.span
                          layoutId={`owner-q-${b.id}`}
                          aria-hidden="true"
                          transition={PILL}
                          className="absolute inset-0 rounded-[5px] bg-champagne-wash"
                        />
                      ) : active ? (
                        <span aria-hidden="true" className="absolute inset-0 rounded-[5px] bg-champagne-wash" />
                      ) : null}
                      <span className="relative z-10">{q.q}</span>
                    </button>
                  );
                })}
              </div>

              <div aria-live="polite" className="mt-2.5 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${b.id}-${question}`}
                    initial={reduce ? false : { opacity: 0.3, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -3 }}
                    transition={reduce ? { duration: 0.01 } : { duration: 0.18, ease: EASE }}
                    className="rounded-[6px] border border-line bg-surface/65 px-3.5 py-3 text-[13.5px] leading-relaxed text-ink"
                  >
                    {activeAnswer}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </figure>
    </article>
  );
}
