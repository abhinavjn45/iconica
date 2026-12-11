import { pageMeta } from "@/lib/seo";
import { dateOf } from "@/content/site";
import CallForPapersBody from "./body";

export const metadata = pageMeta({
  title: "Call for Papers",
  description:
    `ICONICA 2027 invites original, unpublished and high-quality research contributions in intelligent computing. Full paper deadline ${dateOf("submission")?.date ?? "to be announced"}.`,
  path: "/call-for-papers/",
});

export default function CallForPapers() {
  return <CallForPapersBody />;
}
