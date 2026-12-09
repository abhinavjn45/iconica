import { importantDates } from "@/content/site";
import AxisNow from "./AxisNow";

// The plotted range: 1 December 2026 to 31 December 2027.
const START = Date.UTC(2026, 11, 1);
const END = Date.UTC(2027, 11, 31);
const pos = (ms: number) => ((ms - START) / (END - START)) * 100;

const months = Array.from({ length: 13 }, (_, i) => {
  const d = new Date(Date.UTC(2026, 11 + i, 1));
  return { x: pos(d.getTime()), label: d.toLocaleString("en-GB", { month: "long", timeZone: "UTC" }).slice(0, 3), year: d.getUTCFullYear() };
});

/** Key dates drawn on a time axis. Below 820px it becomes a plain list. */
export default function Axis() {
  const marks = importantDates.map((d) => ({ ...d, x: pos(Date.parse(d.iso)) }));
  return (
    <div className="axis">
      <div className="axis-line" aria-hidden="true">
        {months.map((m) => (
          <span key={m.x} style={{ left: `${m.x}%` }}>
            {m.label}
            {m.label === "Dec" || m.label === "Jan" ? ` ${String(m.year).slice(2)}` : ""}
          </span>
        ))}
        <AxisNow start={START} end={END} />
      </div>
      <ol className="axis-marks">
        {marks.map((m, i) => (
          <li key={m.iso} className={i % 2 ? "high" : "low"} style={{ left: `${m.x}%` }}>
            <time dateTime={m.iso}>
              {m.date.replace(/^0/, "").replace(/ ([A-Z][a-z]{2})[a-z]* (\d{4})$/, " $1")}
              <i> 2027</i>
            </time>
            <span>{m.short}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
