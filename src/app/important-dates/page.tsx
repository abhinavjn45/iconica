import Link from "next/link";
import { Note, Page, Title, btn, s } from "@/components/blocks";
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
      <div className={s.tableWrap}>
        <table className={s.stack}>
          <thead>
            <tr>
              <th scope="col">Milestone</th>
              <th scope="col">Date</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            {importantDates.map((d) => (
              <tr key={d.event}>
                <th scope="row">{d.event}</th>
                <td className={s.date}>{d.date}</td>
                <td>{d.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
