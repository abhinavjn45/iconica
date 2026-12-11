"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Fades its content up the first time it scrolls into view. The same markup is rendered for everyone;
 * a rule in globals.css shows the content at once for people who ask for reduced motion, and the
 * layout's <noscript> rule does the same without JavaScript.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  from = "below",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Where the content comes from: below (default), the left, the right, or slightly smaller ("zoom"). */
  from?: "below" | "left" | "right" | "zoom";
}) {
  const start = { below: { y: 22 }, left: { x: -28 }, right: { x: 28 }, zoom: { scale: 0.94 } }[from];
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, ...start }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
