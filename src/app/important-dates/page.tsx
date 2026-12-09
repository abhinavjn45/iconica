import Link from "next/link";
import { btn, DataTable, Note, Page, s, Title } from "@/components/blocks";
import { conference, importantDates } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Important Dates",
  description:
    "Key milestones for ICONICA 2027: full paper submission 31 May 2027, notification of acceptance 06 September 2027, camera-ready papers 15 October 2027.",
  path: "/important-dates/",
});

export default function ImportantDates() {
  return (
    <Page
      a="Important"
      b="Dates"
      section="authors"
      path="/important-dates/"
      intro="Key milestones for paper submission, acceptance notifications and camera-ready preparation."
    >
      <DataTable
        head={["Milestone", "Date", "Details"]}
        rows={importantDates.map((d) => ({ key: d.event, cells: [d.event, d.date, d.note], className: ["", s.date, ""] }))}
      />

      <Note title="Please note">
        These dates are displayed as provided by the conference organisers. Any later changes or extensions will be
        announced on this website.
      </Note>

      <Title a="Next" b="Steps" />
      <p>
        Authors should read the Call for Papers and the Guidelines for Submission before preparing a manuscript.
      </p>
      <p className={s.btns}>
        <Link className={btn.primary} href="/call-for-papers/">Call for Papers</Link>
        <Link className={btn.dark} href="/submission-guidelines/">Guidelines for Submission</Link>
        <a className={btn.line} href={`mailto:${conference.email}`}>Contact the conference team</a>
      </p>
    </Page>
  );
}
