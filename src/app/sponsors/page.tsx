import { pageMeta } from "@/lib/seo";
import SponsorsBody from "./body";

export const metadata = pageMeta({
  title: "Call for Sponsors",
  description:
    "Partner with ICONICA 2027 and connect with a community working across intelligent computing, emerging technologies and real-world innovation.",
  path: "/sponsors/",
});

export default function Sponsors() {
  return <SponsorsBody />;
}
