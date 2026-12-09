import { importantDates } from "@/content/site";
import { cn } from "@/lib/utils";
import AxisNow from "./AxisNow";

// The plotted range: 1 December 2026 to 31 December 2027.
const START = Date.UTC(2026, 11, 1);
const END = Date.UTC(2027, 11, 31);
const pos = (ms: number) => ((ms - START) / (END - START)) * 100;

const months = Array.from({ length: 13 }, (_, i) => {
  const d = new Date(Date.UTC(2026, 11 + i, 1));
  return { x: pos(d.getTime()), label: d.toLocaleString("en-GB", { month: "long", timeZone: "UTC" }).slice(0, 3), year: d.getUTCFullYear() };
});

const tick = "font-mono text-[0.64rem] leading-none tracking-[0.08em] uppercase";

/**
 * Key dates drawn on a time axis. Dates sit above the line on two levels so that neighbours never
 * collide, and the months sit below it. Up to 1000px wide it becomes a vertical timeline.
 */
export default function Axis() {
  const marks = importantDates.map((d) => ({ ...d, x: pos(Date.parse(d.iso)) }));
  return (
    <div className="relative mt-[18px] mb-[22px] h-[236px] max-[1000px]:mt-[26px] max-[1000px]:h-auto">
      <div className="absolute inset-x-0 top-[196px] border-t border-slate max-[1000px]:hidden" aria-hidden="true">
        {months.map((m) => (
          <span
            key={m.x}
            style={{ left: `${m.x}%` }}
            className={cn(tick, "absolute top-0 h-6 border-l border-slate pt-3 pl-[7px] whitespace-nowrap text-[#8f9cb6]")}
          >
            {m.label}
            {m.label === "Dec" || m.label === "Jan" ? ` ${String(m.year).slice(2)}` : ""}
          </span>
        ))}
        <AxisNow start={START} end={END} className={cn(tick, "absolute bottom-0 h-[30px] border-l-2 border-gold pl-[7px] text-gold not-italic")} />
      </div>
      <ol className="max-[1000px]:border-l max-[1000px]:border-slate">
        {marks.map((m, i) => {
          const high = i % 2 === 1;
          const last = i === marks.length - 1;
          return (
            <li
              key={m.iso}
              style={{ left: `${m.x}%` }}
              className={cn(
                "flex flex-col",
                "min-[1001px]:absolute min-[1001px]:-ml-[75px] min-[1001px]:w-[150px] min-[1001px]:items-center min-[1001px]:text-center",
                high ? "min-[1001px]:bottom-[152px]" : "min-[1001px]:bottom-[70px]",
                "max-[1000px]:relative max-[1000px]:left-auto! max-[1000px]:pb-[22px] max-[1000px]:pl-6 max-[1000px]:last:pb-0",
              )}
            >
              <time dateTime={m.iso} className="font-heading text-[1.4rem] leading-[1.2] font-medium whitespace-nowrap">
                {m.date.replace(/^0/, "").replace(/ ([A-Z][a-z]{2})[a-z]* (\d{4})$/, " $1")}
                <i className="not-italic min-[1001px]:hidden"> 2027</i>
              </time>
              <span className="mt-[3px] font-mono text-[0.66rem] leading-[1.45] tracking-[0.07em] text-mist uppercase">{m.short}</span>
              {/* Stem from the label down to the line, then the dot on the line. */}
              <span
                aria-hidden="true"
                className={cn("absolute top-[calc(100%+8px)] left-1/2 w-px bg-[#8f9cb6] max-[1000px]:hidden", high ? "h-[99px]" : "h-[17px]")}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute size-[11px] rounded-full border-2",
                  last ? "border-gold bg-gold" : "border-white bg-deep",
                  "min-[1001px]:left-1/2 min-[1001px]:-ml-[5px]",
                  high ? "min-[1001px]:top-[calc(100%+107px)]" : "min-[1001px]:top-[calc(100%+25px)]",
                  "max-[1000px]:top-2 max-[1000px]:-left-1.5",
                )}
              />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
