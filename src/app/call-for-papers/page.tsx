import Link from "next/link";
import { Note, Page, Title, btn, s } from "@/components/blocks";
import { conference, dateOf, submission, tracks } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Call for Papers",
  description:
    `ICONICA 2027 invites original, unpublished and high-quality research contributions in intelligent computing. Full paper deadline ${dateOf("submission")?.date ?? "to be announced"}.`,
  path: "/call-for-papers/",
});

export default function CallForPapers() {
  return (
    <Page
      a="Call for"
      b="Papers"
      section="authors"
      path="/call-for-papers/"
      intro="The Second International Conference on Next-Gen Intelligent Computing and Applications invites original, unpublished and high-quality research contributions from researchers, academicians, industry professionals and practitioners worldwide."
    >
      <dl className={s.defs}>
        <div>
          <dt>Conference edition</dt>
          <dd>Second International Conference</dd>
        </div>
        <div>
          <dt>Conference dates</dt>
          <dd>{conference.dates}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{conference.venue}</dd>
        </div>
        <div>
          <dt>Full paper deadline</dt>
          <dd>{dateOf("submission")?.date ?? "To be announced"}</dd>
        </div>
        <div>
          <dt>Submission portal</dt>
          <dd>
            {submission.portal ? (
              <a href={submission.portal} target="_blank" rel="noopener">
                Submit on Microsoft CMT
              </a>
            ) : (
              "ICONICA 2027 Microsoft CMT link to be announced"
            )}
          </dd>
        </div>
      </dl>

      {submission.portal ? (
        <p className={s.btns}>
          <a className={btn.primary} href={submission.portal} target="_blank" rel="noopener">
            Submit your paper
          </a>
        </p>
      ) : (
        <Note title="Paper submission portal">The submission portal for 2027 will be posted on this page.</Note>
      )}

      <Title a="Invitation to" b="Contribute" />
      <p>
        ICONICA 2027 aims to provide a platform for presenting innovative research, exchanging ideas and fostering
        collaborations in the rapidly evolving domain of intelligent computing and its transformative applications.
        Researchers, academicians, industry professionals and practitioners are invited to contribute original,
        unpublished and high-quality work.
      </p>
      <h3 className={s.sub}>Conference objectives</h3>
      <ul className={s.bullets}>
        <li>Promote interdisciplinary dialogue across computing domains.</li>
        <li>Showcase cutting-edge research in intelligent systems.</li>
        <li>Bridge academia–industry collaboration.</li>
        <li>Encourage practical and scalable solutions.</li>
        <li>Explore ethical, responsible and sustainable AI innovations.</li>
      </ul>

      <Title a="Research" b="Tracks" />
      <ul className={s.tracks}>
        {tracks.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className={s.small}>
        These topics are adapted from the previous conference programme and are indicative only. The confirmed scope
        and track list for 2027 will be published on this page.
      </p>

      <Title a="Prepare Your" b="Submission" />
      <p>
        Review the submission guidance before preparing your manuscript. Please consult this website for the latest
        instructions applicable to the 2027 edition.
      </p>
      <p className={s.btns}>
        <Link className={btn.primary} href="/submission-guidelines/">Guidelines for Submission</Link>
        <Link className={btn.dark} href="/important-dates/">Important Dates</Link>
        <a className={btn.line} href={`mailto:${conference.email}`}>Enquire about paper submissions</a>
      </p>

      <p className={s.small}>
        The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service
        was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as
        well as for software development and support.
      </p>
    </Page>
  );
}
