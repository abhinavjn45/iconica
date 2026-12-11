"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useSite } from "@/components/LiveContent";
import { cn } from "@/lib/utils";

/** The key dates as a timeline. The conference row is highlighted and the next milestone is marked. */
export default function KeyDates() {
  const { importantDates } = useSite();
  // Set after mount so the static HTML does not carry a build-time date.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  const next = now === null ? -1 : importantDates.findIndex((d) => Date.parse(d.iso) + 86400000 > now);

  return (
    <ol className="max-w-[900px]">
      {importantDates.map((d, i) => {
        const main = d.event === "Conference";
        const past = now !== null && next !== -1 && i < next;
        return (
          <motion.li
            key={d.iso}
            data-reveal
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: past ? 0.55 : 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -40px 0px" }}
            transition={{ duration: 0.6, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "grid grid-cols-[minmax(0,15.5rem)_1.25rem_minmax(0,1fr)] items-center border-b border-white/10 px-4 py-3.5 max-sm:grid-cols-[1.25rem_minmax(0,1fr)] max-sm:px-2",
              main && "rounded-lg border-gold bg-gold text-deep",
            )}
          >
            <time dateTime={d.iso} className="font-heading text-[clamp(1.2rem,2vw,1.5rem)] leading-tight tracking-[-0.008em] max-sm:col-start-2">
              {d.date.replace(/^0/, "")}
            </time>
            {/* The line and dot of the timeline. */}
            <span aria-hidden="true" className="relative -my-3.5 h-[calc(100%+1.75rem)] self-stretch max-sm:col-start-1 max-sm:row-span-2 max-sm:row-start-1">
              <span className={cn("absolute inset-y-0 left-1/2 w-px -translate-x-1/2", main ? "bg-deep/30" : "bg-gold/40")} />
              <span className={cn("absolute top-1/2 left-1/2 size-[9px] -translate-1/2 rounded-full border-2", main ? "border-deep bg-deep" : i === next ? "border-gold bg-gold" : "border-gold bg-deep")} />
            </span>
            <span className={cn("ml-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8rem] font-medium tracking-[0.1em] uppercase max-sm:col-start-2 max-sm:mt-1 max-sm:ml-0", main ? "text-deep" : "text-gold")}>
              {d.event}
              {i === next && !main ? (
                <Badge className="h-auto bg-gold px-2.5 py-0.5 text-[0.62rem] font-medium tracking-[0.12em] text-deep">Next</Badge>
              ) : null}
            </span>
          </motion.li>
        );
      })}
    </ol>
  );
}
