import { pageMeta } from "@/lib/seo";
import ProgrammeBody from "./body";

export const metadata = pageMeta({
  title: "Activities at a Glance",
  description:
    "The research, dialogue and innovation activities envisioned for ICONICA 2027: technical tracks, keynotes, student engagement and recognition of excellence.",
  path: "/programme/",
});

export default function Programme() {
  return <ProgrammeBody />;
}
