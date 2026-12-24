"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { services } from "@/lib/content";
import { businesses, businessOf, counterOf, demoReducer, initialDemo, NAME_MAX, rowsOf, shownName, typedName } from "@/lib/demo";
import { scrollToId, scrollToY } from "@/lib/scroll";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";
import { useStill } from "@/lib/use-still";
import { cn } from "@/lib/utils";
import { SERVICE_EVENT, type ServiceChoice } from "./quote-form";
import { RibbonMark } from "./ribbon-line";
import { Sign } from "./try-it/business-art";
import Found from "./try-it/found";
import OrderDot from "./try-it/order-dot";
import Owner from "./try-it/owner";
import ServiceChain from "./try-it/service-chain";
import Website from "./try-it/website";
import { Button } from "./ui/button";
import { PILL } from "@/lib/motion";

const MENU = 72; // px the menu covers at the top
const PHONE_BAR = 100; // px the call and quote bar covers at the bottom of a phone, with room for a home indicator
const ROOM = 16; // px left free above and below
const clearArea = () => ({ top: MENU, bottom: window.innerHeight - (window.innerWidth < 640 ? PHONE_BAR : 0) });

// Concise starting-point notes grounded directly in Falcro Groups' real services (lib/content.ts)
const serviceNotes: Record<string, string> = {
  websites: "Sites you update yourself",
  apps: "Orders, stock, billing & staff",
  ai: "24/7 replies & less typing",
  design: "Logos, cards & social look",
  seo: "Maps, local search & reports",
  "not-sure": "Talk it through with us",
};

/* The live example: a sample business that works with nothing typed in, and takes the visitor's own name if they want.
   One order crosses from the customer's storefront to the owner's obsidian console. Rules and content: lib/demo.ts.
   Nothing typed here is stored or sent. */
export default function TryIt() {
  const [state, act] = useReducer(demoReducer, initialDemo);
  const [riding, setRiding] = useState(false);
  const [personal, setPersonal] = useState(false); // the name field is open
  const [opened, setOpened] = useState(false); // phones show only the nameplate and one button until this is asked for
  const rest = opened ? "" : "max-sm:hidden";
  const opener = useRef<HTMLDivElement>(null);
  const stages = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const sign = useRef<HTMLDivElement>(null);
  const personalise = useRef<HTMLButtonElement>(null);
  const still = useStill();
  const b = businessOf(state);
  const name = shownName(state);

  // A sent order sets off once the owner's list can be seen: its heading and first row, where the new one lands, clear
  // of the menu and the phone bar. Scrolled out of sight, it waits again. A layout effect, so that when the list is
  // already in sight the button for going there never flashes up.
  useIsomorphicLayoutEffect(() => {
    const heading = document.getElementById("try-order-to");
    const list = document.getElementById("try-owner-list");
    if (state.phase !== "sent" || !heading || !list) return;
    const look = () => {
      const { top, bottom } = clearArea();
      const first = list.firstElementChild!.getBoundingClientRect();
      const start = heading.getBoundingClientRect().top;
      const room = first.bottom - start <= bottom - top; // not so when zoomed far in: then the row alone will do
      if (first.bottom < top || first.top > bottom) setRiding(false);
      else if ((room ? start : first.top) >= top && (room ? first.bottom : first.top) <= bottom) setRiding(true);
    };
    look();
    const ro = new ResizeObserver(look);
    ro.observe(document.body);
    window.addEventListener("scroll", look, { passive: true });
    window.addEventListener("resize", look);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", look);
      window.removeEventListener("resize", look);
      setRiding(false);
    };
  }, [state.phase]);

  // Go to the owner's card if its list then fits on the screen, or else to the list itself. Worked out here rather than
  // with scrollToId, because the list must also end above the phone bar.
  const seeOwner = () => {
    const topOf = (id: string) => document.getElementById(id)!.getBoundingClientRect().top;
    const list = document.getElementById("try-owner-list")!.getBoundingClientRect();
    const { top, bottom } = clearArea();
    const fits = list.bottom - topOf("try-owner") + 2 * ROOM <= bottom - top;
    scrollToY(window.scrollY + topOf(fits ? "try-owner" : "try-order-to") - top - ROOM);
  };

  // A phone's keyboard opens over the nameplate under the field: move up just enough to see the name on it, with the field
  // still below the menu. On some phones the whole page gets shorter and the phone bar sits on top of the keyboard.
  useEffect(() => {
    const screen = window.visualViewport;
    if (!screen) return;
    const keep = () => {
      if (document.activeElement !== field.current || !field.current || !sign.current) return;
      const { top, bottom } = clearArea();
      const hidden = sign.current.getBoundingClientRect().bottom + 12 - Math.min(bottom, screen.offsetTop + screen.height);
      const room = field.current.getBoundingClientRect().top - top - 4;
      if (hidden > 0 && room > 0) window.scrollBy({ top: Math.min(hidden, room), behavior: "instant" });
    };
    screen.addEventListener("resize", keep);
    return () => screen.removeEventListener("resize", keep);
  }, []);

  const travelling = state.phase === "sent" && riding;
  useEffect(() => {
    if (travelling && still) act({ type: "arrive" });
  }, [travelling, still]);

  // Opened on a phone: what was hidden comes in where the button was.
  const openAll = () => {
    const before = sign.current?.getBoundingClientRect().top ?? 0;
    flushSync(() => setOpened(true));
    opener.current?.focus({ preventScroll: true });
    // a button has come in above the nameplate: keep the nameplate where the visitor is looking
    window.scrollBy({ top: (sign.current?.getBoundingClientRect().top ?? 0) - before, behavior: "instant" });
    if (still || !opener.current || !stages.current) return;
    gsap.from([opener.current, stages.current], { opacity: 0, y: 24, duration: 0.5, ease: "power3.out", stagger: 0.1, clearProps: "all" });
  };

  const backToSample = () => {
    act({ type: "name", value: "" });
    flushSync(() => setPersonal(false));
    personalise.current?.focus({ preventScroll: true });
  };

  const chooseService = (id: string, byKeyboard: boolean) => {
    // only a name the visitor typed goes to the form, never the sample one
    window.dispatchEvent(new CustomEvent<ServiceChoice>(SERVICE_EVENT, { detail: { service: id, business: typedName(state) || undefined } }));
    history.replaceState(null, "", `?service=${id}#quote`);
    scrollToId("quote-form"); // the form itself, so the chosen service is in sight
    // carry on typing in the form; not after a tap, which would open the phone's keyboard
    if (byKeyboard) document.querySelector<HTMLElement>("#quote input")?.focus({ preventScroll: true });
  };

  const handoffChoices = [...services.map((s) => ({ id: s.id, name: s.name })), { id: "not-sure", name: "Not sure yet" }].map((c) => ({
    ...c,
    note: serviceNotes[c.id] ?? "",
  }));

  return (
    <section id="try" aria-labelledby="try-h" className="relative pt-20 pb-14 sm:pt-24">
      <RibbonMark line="a" className="top-0 left-1/2" />
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="relative">
          <RibbonMark line="a" className="-top-6 -left-2.5 sm:-left-6 lg:-left-7" />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-7 bg-champagne" />
                <span className="font-mono text-[0.72rem] font-medium tracking-[0.14em] text-champagne-ink uppercase">
                  Live Example
                </span>
              </div>
              <h2 id="try-h" className="max-w-[15.5ch] text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.032em] text-ink">
                See what your business could look like online.
              </h2>
              <p className="mt-4 max-w-[46ch] text-[1.06rem] leading-relaxed text-ink-soft">
                Explore a live example of how a business can attract customers, showcase its services and receive orders.
              </p>
              <div className={cn("mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap", rest)}>
                <Button asChild className="try-cta-bevel max-sm:hidden">
                  <a href="#try-stages">
                    Explore a sample business
                    <ArrowDown className="size-4" strokeWidth={1.75} aria-hidden />
                  </a>
                </Button>
                {personal ? null : (
                  <Button
                    ref={personalise}
                    variant="secondary"
                    aria-expanded={false}
                    onClick={() => setPersonal(true)}
                    className="cursor-pointer border-line-strong bg-raised hover:border-ink/50 hover:bg-raised"
                  >
                    Personalise it for my business
                  </Button>
                )}
              </div>
              {personal ? (
                <div className="mt-6 grid max-w-[30rem] gap-2">
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="try-name" className="text-[0.92rem] font-medium text-ink">
                      Your business name
                    </label>
                    <button
                      type="button"
                      onClick={backToSample}
                      className="min-h-11 cursor-pointer text-[0.9rem] text-ink underline decoration-champagne underline-offset-[0.3em] transition hover:text-champagne-ink"
                    >
                      Use the sample name
                    </button>
                  </div>
                  <input
                    ref={field}
                    autoFocus
                    id="try-name"
                    type="text"
                    autoComplete="organization"
                    autoCapitalize="words"
                    spellCheck={false}
                    enterKeyHint="done"
                    maxLength={NAME_MAX}
                    placeholder={b.exampleName}
                    aria-describedby="try-name-note"
                    value={state.typed}
                    onChange={(e) => act({ type: "name", value: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.nativeEvent.isComposing) e.currentTarget.blur();
                    }}
                    className="h-12 w-full rounded-[6px] border border-line-strong bg-raised px-4 text-[1rem] text-ink outline-none transition-[border-color,box-shadow] hover:border-slate focus:border-ink focus:shadow-[0_0_0_3px_rgb(198_139_64/0.22)]"
                  />
                  <p id="try-name-note" className="text-[0.88rem] text-slate">
                    It appears in every example below. We only see it if you send the quote form.
                  </p>
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-7">
              <div ref={sign}>
                <Sign id={b.id} name={name} kind={b.kind} />
              </div>
              {opened ? null : (
                <Button size="lg" onClick={openAll} aria-expanded={false} className="try-cta-bevel mt-5 w-full cursor-pointer sm:hidden">
                  Try the live example
                  <ArrowDown className="size-4" strokeWidth={1.75} aria-hidden />
                </Button>
              )}
              <div ref={opener} tabIndex={-1} className={cn("outline-none", rest)}>
                <fieldset className="mt-4">
                  <legend className="font-mono text-[0.68rem] font-medium tracking-[0.12em] text-slate uppercase">
                    Show me a
                  </legend>
                  <div className="mt-1.5 flex items-center gap-1 overflow-x-auto border-b border-line-strong pb-px [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden">
                    {businesses.map((x) => {
                      const active = x.id === b.id;
                      return (
                        <label key={x.id} className="relative shrink-0 cursor-pointer">
                          <input
                            type="radio"
                            name="try-type"
                            value={x.id}
                            checked={active}
                            onChange={() => act({ type: "business", id: x.id })}
                            className="peer sr-only"
                          />
                          <span
                            className={cn(
                              "relative inline-flex min-h-11 items-center px-3.5 text-[0.92rem] whitespace-nowrap transition-colors peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-ink sm:px-4",
                              active ? "font-semibold text-ink" : "font-medium text-ink-soft hover:text-ink",
                            )}
                          >
                            <span>{x.label}</span>
                            {active && !still ? (
                              <motion.span
                                layoutId="try-type-tab"
                                aria-hidden="true"
                                transition={PILL}
                                className="absolute right-0 -bottom-px left-0 h-[2px] bg-champagne"
                              />
                            ) : active ? (
                              <span
                                aria-hidden="true"
                                className="absolute right-0 -bottom-px left-0 h-[2px] bg-champagne"
                              />
                            ) : null}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            </div>
          </div>

          <div ref={stages} id="try-stages" className={cn("relative mt-12 sm:mt-14", rest)}>
            <Found b={b} name={name} />
            <div aria-hidden="true" className="relative h-9">
              <RibbonMark line="a" className="bottom-0 -left-2.5 sm:-left-6 lg:-left-7" />
            </div>
            <div className="relative mt-11 grid gap-14 lg:grid-cols-2 lg:gap-20">
              <RibbonMark line="a" className="top-0 -left-2.5 sm:-left-6 lg:left-1/2" />
              <RibbonMark line="a" id="try-order-rail" className="bottom-0 -left-2.5 sm:-left-6 lg:left-1/2" />
              <Website
                b={b}
                name={name}
                item={state.item}
                sent={state.phase !== "idle"}
                waiting={state.phase === "sent" && !riding}
                arrived={state.phase === "arrived"}
                onItem={(index) => act({ type: "item", index })}
                onSend={() => act({ type: "send" })}
                onSee={seeOwner}
                onReset={() => act({ type: "reset" })}
              />
              <Owner
                b={b}
                name={name}
                rows={rowsOf(state)}
                count={counterOf(state)}
                arrived={state.phase === "arrived"}
                question={state.question}
                onAsk={(index) => act({ type: "ask", index })}
              />
            </div>
            {travelling && !still ? <OrderDot within={stages} from="try-order-from" rail="try-order-rail" to="try-order-to" onLanded={() => act({ type: "arrive" })} /> : null}
          </div>

          <p role="status" className="sr-only">
            {state.phase === "sent" ? `${b.sentLine} It is on its way to the owner's screen.` : null}
            {state.phase === "arrived" ? `New in ${b.ownerTitle}: ${b.items[state.item].name}. It is first in the list. ${b.counter.label}: ${counterOf(state)}.` : null}
          </p>

          <ServiceChain
            choices={handoffChoices}
            businessName={typedName(state) ? name : undefined}
            onChoose={chooseService}
            className={rest}
          />
        </div>
      </div>
    </section>
  );
}
