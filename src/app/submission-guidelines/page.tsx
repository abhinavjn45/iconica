import { pageMeta } from "@/lib/seo";
import SubmissionGuidelinesBody from "./body";

export const metadata = pageMeta({
  title: "Guidelines for Submission",
  description:
    "How to prepare and submit a manuscript for ICONICA 2027: IEEE conference template, submission steps, camera-ready requirements and formatting checklist.",
  path: "/submission-guidelines/",
});

export default function SubmissionGuidelines() {
  return <SubmissionGuidelinesBody />;
}
