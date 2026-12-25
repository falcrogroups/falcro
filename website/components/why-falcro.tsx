"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { promises, team } from "@/lib/content";
import { useStill } from "@/lib/use-still";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The bird of the logo in three pieces, cut along the logo's own gaps, in percent of the picture. Wing and head share
// the body, so those two overlap by a hair and no seam shows.
const CUT = {
  tail: "polygon(0% 58%, 44% 58%, 50.8% 56.2%, 52% 57.5%, 53.6% 61%, 52.5% 65.5%, 49% 69%, 41% 73.5%, 29% 82%, 0% 100%)",
  wing: "polygon(0% 0%, 100% 0%, 70% 44%, 71.4% 52%, 70.9% 59.5%, 62% 80%, 30% 82%, 41% 73.5%, 49% 69%, 52.5% 65.5%, 53.6% 61%, 52% 57.5%, 50.8% 56.2%, 44% 58%, 0% 58%)",
  head: "polygon(70% 40%, 100% 40%, 100% 80%, 61.6% 80%, 70.4% 59.5%, 71% 52%)",
};

// Crisp vector ring around a person's initials — stays sharp at every DPR with zero raster offset clipping.
function AvatarRing({ initials }: { initials: string }) {
  return (
    <span aria-hidden="true" className="relative grid size-16 shrink-0 place-items-center rounded-full font-display text-[0.95rem] font-bold text-champagne-ink">
      <svg viewBox="0 0 64 64" className="pointer-events-none absolute inset-0 size-full" fill="none">
        <circle cx="32" cy="32" r="29" stroke="#c98b3a" strokeOpacity="0.34" strokeWidth="1.25" />
        <circle cx="32" cy="32" r="24.5" stroke="#96601a" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="24.5" stroke="#f2d6a0" strokeOpacity="0.65" strokeWidth="0.75" strokeDasharray="36 120" strokeDashoffset="-18" />
      </svg>
      <span className="relative">{initials}</span>
    </span>
  );
}

/*
  Why Falcro: the mark puts itself together with scroll (CSS view-timeline where supported, GSAP ScrollTrigger fallback),
  then turns a little after the pointer. Beside it, what a customer can count on, and below, the people
  behind it.
*/
export default function WhyFalcro() {
  const still = useStill();
  const markWrap = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 20 });
  const sry = useSpring(ry, { stiffness: 160, damping: 20 });

  useGSAP(
    () => {
      if (typeof CSS !== "undefined" && CSS.supports("(animation-timeline: view()) and (animation-range: entry)")) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-whole]", { opacity: 0 });
        gsap.set("[data-parts]", { autoAlpha: 1 });
        gsap
          .timeline({
            defaults: { ease: "power1.out" },
            scrollTrigger: { trigger: markWrap.current, start: "top 95%", end: "top 28%", scrub: 0.35 },
          })
          .from("[data-part=ring]", { rotation: -110, scale: 0.86, opacity: 0, duration: 0.96 }, 0)
          .from("[data-part=tail]", { xPercent: -26, yPercent: 6, opacity: 0, duration: 0.72 }, 0.28)
          .from("[data-part=wing]", { rotation: 34, scale: 0.62, opacity: 0, duration: 0.84 }, 0.48)
          .from("[data-part=head]", { xPercent: 16, yPercent: -3, opacity: 0, duration: 0.68 }, 0.76)
          .to("[data-whole]", { opacity: 1, duration: 0.14, ease: "none" }, 1.32)
          .to("[data-parts]", { autoAlpha: 0, duration: 0.12, ease: "none" }, 1.42)
          .fromTo(".shine > i", { x: 0, xPercent: -130, skewX: -18 }, { xPercent: 330, skewX: -18, duration: 0.64, ease: "power1.inOut" }, 1.36);
      });
    },
    { scope: markWrap },
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse" || !markWrap.current) return;
    const rect = markWrap.current.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    ry.set(nx * 9);
    rx.set(-ny * 9);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <>
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div
            ref={markWrap}
            data-why-mark
            onPointerMove={onMove}
            onPointerLeave={reset}
            className="relative mx-auto w-[min(62vw,19rem)] [perspective:900px] lg:w-full lg:max-w-[26rem]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(216_167_92/0.22),transparent_72%)]"
            />
            <motion.div style={still ? undefined : { rotateX: srx, rotateY: sry }} className="relative will-change-transform">
              <img
                data-whole
                src="/falcro-mark.png"
                alt="The Falcro mark: a bronze bird flying through a ring"
                width={510}
                height={440}
                className="mx-auto block h-auto w-full md:drop-shadow-[0_18px_28px_rgb(20_24_31/0.12)]"
              />
              <div data-parts aria-hidden="true" className="invisible absolute inset-0 [&_img]:absolute [&_img]:inset-0 [&_img]:size-full">
                <img data-part="ring" src="/intro/arcs.webp" alt="" decoding="async" style={{ transformOrigin: "54.8% 58.6%" }} />
                <img data-part="tail" src="/intro/bird.webp" alt="" decoding="async" style={{ clipPath: CUT.tail, transformOrigin: "52% 61%" }} />
                <img data-part="wing" src="/intro/bird.webp" alt="" decoding="async" style={{ clipPath: CUT.wing, transformOrigin: "60% 66%" }} />
                <img data-part="head" src="/intro/bird.webp" alt="" decoding="async" style={{ clipPath: CUT.head, transformOrigin: "70% 56%" }} />
              </div>
              <span aria-hidden="true" className="shine absolute inset-0 max-md:hidden">
                <i />
              </span>
            </motion.div>
            <p className="mt-4 text-center text-[0.9rem] text-slate">Fal for falcon, fast. Cro for crow, knowledgeable.</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 id="why-h" className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.03em] text-ink">
            What you can count on
          </h2>
          <ul className="mt-8 grid gap-x-10 border-b border-line-strong sm:mt-10 md:grid-cols-2">
            {promises.map((p) => (
              <li key={p.title} className="border-t border-line-strong py-5 sm:py-7">
                <h3 className="text-[1.25rem] leading-snug text-ink">{p.title}</h3>
                <p className="mt-2 text-[1.05rem] text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="mt-14 text-[1.5rem] leading-tight text-ink sm:mt-20 sm:text-[1.75rem]">The people behind Falcro</h2>
      <ul className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m) => (
          <li key={m.name} className="flex items-center gap-4">
            <AvatarRing initials={m.initials} />
            <div className="min-w-0">
              <p className="font-display text-[1.08rem] leading-snug font-bold text-ink">{m.name}</p>
              <p className="mt-0.5 text-[0.95rem] leading-snug text-ink-soft">{m.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
