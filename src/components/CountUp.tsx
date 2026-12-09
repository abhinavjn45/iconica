"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** A number that counts up from zero the first time it scrolls into view. The HTML carries the final value. */
export default function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const still = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!seen || still || !el) return;
    const run = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (el.textContent = String(Math.round(v))) });
    return () => run.stop();
  }, [seen, still, to]);
  return <span ref={ref}>{to}</span>;
}
