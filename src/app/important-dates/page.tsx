import { pageMeta } from "@/lib/seo";
import { importantDates } from "@/content/site";
import ImportantDatesBody from "./body";

export const metadata = pageMeta({
  title: "Important Dates",
  description:
    `Key milestones for ICONICA 2027: ${importantDates.filter((d) => d.key !== "conference").map((d) => `${d.event.toLowerCase()} ${d.date}`).join(", ")}.`,
  path: "/important-dates/",
});

export default function ImportantDates() {
  return <ImportantDatesBody />;
}
