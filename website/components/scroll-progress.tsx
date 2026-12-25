"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { usePhone } from "@/lib/use-media";
import { useStill } from "@/lib/use-still";

/*
  Thin bronze hairline pinned to the top edge of the viewport so long-page scroll depth reads at a glance.
  On a phone the browser moves it by itself (.scroll-line in globals.css), with no script on scroll.
  Disabled under prefers-reduced-motion.
*/
const LINE = "pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-champagne-ink via-champagne to-on-dark-gold";

export default function ScrollProgress() {
  const still = useStill();
  const phone = usePhone();
  if (still) return null;
  return phone ? <div aria-hidden="true" className={`scroll-line ${LINE}`} /> : <SprungLine />;
}

function SprungLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  return <motion.div aria-hidden="true" style={{ scaleX }} className={LINE} />;
}
