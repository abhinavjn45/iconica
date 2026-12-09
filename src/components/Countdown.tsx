"use client";

import { useEffect, useState } from "react";

// The conference opens on the morning of 25 November 2027, India time.
const OPENS = Date.parse("2027-11-25T09:00:00+05:30");

/** Days, hours, minutes and seconds to the opening of the conference. */
export default function Countdown() {
  // Set after mount so the static HTML does not carry a build-time value.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = now === null ? null : Math.max(0, OPENS - now);
  const parts: [string, number | null][] = [
    ["Days", left === null ? null : Math.floor(left / 86400000)],
    ["Hrs", left === null ? null : Math.floor(left / 3600000) % 24],
    ["Min", left === null ? null : Math.floor(left / 60000) % 60],
    ["Sec", left === null ? null : Math.floor(left / 1000) % 60],
  ];

  return (
    <div className="flex h-full items-center justify-between gap-2 bg-deep px-[clamp(18px,2.4vw,34px)] py-6 text-white" role="timer" aria-label="Time to the conference">
      {parts.map(([label, value]) => (
        <div key={label} className="flex-1 text-center">
          <b className="block font-heading text-[clamp(1.6rem,2.6vw,2.1rem)] leading-none font-medium tabular-nums">
            <span key={value ?? "none"} className="tick">
              {value === null ? "–" : String(value).padStart(2, "0")}
            </span>
          </b>
          <span className="mt-2.5 block text-[0.68rem] font-semibold tracking-[0.14em] text-white/60 uppercase">{label}</span>
        </div>
      ))}
    </div>
  );
}
