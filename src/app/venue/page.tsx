import { pageMeta } from "@/lib/seo";
import VenueBody from "./body";

export const metadata = pageMeta({
  title: "Venue and Travel",
  description:
    "How to reach ICONICA 2027 at CHRIST (Deemed to be University), Hosur Road, Bengaluru: travel by air, rail and bus, accommodation and local attractions.",
  path: "/venue/",
});

export default function Venue() {
  return <VenueBody />;
}
