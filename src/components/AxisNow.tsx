"use client";

import { useEffect, useState } from "react";
import { importantDates } from "@/content/site";

const DAY = 86400000;

function useNow() {
  // Set after mount so the static HTML does not carry a build-time date.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  return now;
}

/** The "today" tick on the axis. */
export default function AxisNow({ start, end }: { start: number; end: number }) {
  const now = useNow();
  if (now === null || now < start || now > end) return null;
  return (
    <i className="axis-now" style={{ left: `${((now - start) / (end - start)) * 100}%` }}>
      Today
    </i>
  );
}

/** Days remaining to the next milestone, for example "173 days to full paper submission". */
export function DaysTo() {
  const now = useNow();
  if (now === null) return null;
  const next = importantDates.find((d) => Date.parse(d.iso) + DAY > now);
  if (!next) return null;
  const days = Math.max(0, Math.ceil((Date.parse(next.iso) - now) / DAY));
  return (
    <p className="days-to">
      <b>{days}</b> {days === 1 ? "day" : "days"} to {next.event === "Conference" ? "the conference" : next.event.toLowerCase().replace(" deadline", "")}
    </p>
  );
}
