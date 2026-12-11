import { pageMeta } from "@/lib/seo";
import CommitteePageBody from "./body";

export const metadata = pageMeta({
  title: "Organising Committee",
  description:
    "Patrons, conference chairs, technical programme committee, steering committee and organising team of ICONICA 2027.",
  path: "/committee/",
});

export default function CommitteePage() {
  return <CommitteePageBody />;
}
