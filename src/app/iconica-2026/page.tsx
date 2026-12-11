import { pageMeta } from "@/lib/seo";
import Gallery2026Body from "./body";

export const metadata = pageMeta({
  title: "ICONICA 2026 Gallery",
  description: "Photographs and the aftermovie of ICONICA 2026, the first edition of the conference at CHRIST (Deemed to be University), Bengaluru.",
  path: "/iconica-2026/",
});

export default function Gallery2026() {
  return <Gallery2026Body />;
}
