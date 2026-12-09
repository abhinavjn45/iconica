import { Ext, Note, Page, Title, s } from "@/components/blocks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Guidelines for Submission",
  description:
    "How to prepare and submit a manuscript for ICONICA 2027: IEEE conference template, submission steps, camera-ready requirements and formatting checklist.",
  path: "/submission-guidelines/",
});

export default function SubmissionGuidelines() {
  return (
    <Page
      a="Guidelines for"
      b="Submission"
      section="authors"
      path="/submission-guidelines/"
      intro="Prepare and submit your manuscript for the Second International Conference on Next-Gen Intelligent Computing and Applications. Please review the formatting, submission and final-paper requirements carefully."
    >
      <p>
        Authors should prepare their manuscripts using the official IEEE conference template and ensure that the paper
        is complete, clearly written and correctly formatted. The submission portal and conference-specific
        instructions for ICONICA 2027 will be announced by the organisers.
      </p>
      <Note title="2027 submission portal">
        The Microsoft CMT link used for the 2026 edition is not a confirmed submission link for ICONICA 2027. Please
        use the portal announced on this website when submissions open.
      </Note>

      <Title a="Initial" b="Submission" />
      <ol className={s.steps}>
        <li>
          <h3 className={s.sub}>Prepare your paper</h3>
          <p>
            Prepare the manuscript in PDF or DOCX format, following the official IEEE conference template. Check the
            current call for papers for any specific page limit or topic requirements.
          </p>
          <ul className={s.bullets}>
            <li><Ext href="https://www.overleaf.com/latex/templates/ieee-conference-template/grfzhhncsfqn">IEEE conference template on Overleaf (LaTeX)</Ext></li>
            <li><Ext href="https://www.ieee.org/content/dam/ieee-org/ieee/web/org/conferences/conference-template-a4.docx">IEEE conference template for MS Word (A4)</Ext></li>
            <li><Ext href="https://www.ieee.org/conferences/publishing/templates">IEEE template instructions</Ext></li>
          </ul>
        </li>
        <li>
          <h3 className={s.sub}>Check the submission requirements</h3>
          <p>
            Review the conference topics, important dates, manuscript requirements and submission instructions
            published for ICONICA 2027. Select the most relevant topic area when submitting.
          </p>
          <p>
            Ensure that author names, affiliations, email addresses, title, abstract and keywords are accurate and
            consistent across the manuscript and submission form.
          </p>
        </li>
        <li>
          <h3 className={s.sub}>Submit through the announced portal</h3>
          <p>
            Create or sign in to an account on the submission platform designated by the ICONICA 2027 organisers.
            Complete all requested author and paper details and upload the manuscript in the required format. The
            2027 submission link will be added here once announced.
          </p>
        </li>
        <li>
          <h3 className={s.sub}>Review before final submission</h3>
          <p>
            Check the uploaded file to confirm that all pages render correctly, figures and tables are legible,
            references are complete, and the PDF has no conversion errors or unintended identifying information if
            anonymous review is required. Follow the conference’s published review and anonymity rules where
            applicable.
          </p>
        </li>
      </ol>

      <Title a="Camera-Ready" b="Guidelines" />
      <p>
        For papers accepted for presentation and publication. Accepted authors should follow the decision letter and
        the official camera-ready instructions issued for ICONICA 2027.
      </p>
      <h3 className={s.sub}>Final revisions</h3>
      <ul className={s.bullets}>
        <li>Review the acceptance decision and incorporate the reviewers’ comments.</li>
        <li>
          The previous edition specified a length of 4–6 pages, with approval from the Technical Programme Committee
          (TPC) required for longer papers. Confirm the final 2027 page limit before submission.
        </li>
        <li>
          The previous edition requested revisions to be highlighted in yellow and a point-by-point response form.
          Follow this requirement if it is retained in the 2027 instructions.
        </li>
        <li>Check all author details, affiliations, figures, tables, citations and references.</li>
      </ul>
      <h3 className={s.sub}>Registration and final upload</h3>
      <ul className={s.bullets}>
        <li>
          Complete author registration according to the conference’s registration policy. Registration may be required
          for inclusion in the proceedings.
        </li>
        <li>Upload the final PDF and any additional source files requested by the organisers.</li>
        <li>
          Submit payment confirmation, author-information updates, copyright forms and identification documents only
          where requested through official conference channels.
        </li>
        <li>Complete the applicable IEEE copyright process and any publication checks communicated to accepted authors.</li>
      </ul>
      <Note>
        The camera-ready requirements above include items used in the previous edition. The official ICONICA 2027
        acceptance and camera-ready instructions will take precedence if any requirements differ.
      </Note>

      <Title a="Formatting" b="Checklist" />
      <ul className={s.bullets}>
        <li>Use the official conference/IEEE template without altering required headers, footers or layout settings.</li>
        <li>Use clear, high-resolution figures and tables with captions.</li>
        <li>Check spelling, grammar, references and citation consistency.</li>
        <li>Confirm that the manuscript complies with the current page limit and submission policy.</li>
        <li>Ensure the uploaded files open correctly and match the final version.</li>
      </ul>

      <Title a="Visa" b="Information" />
      <p>
        International participants should check the applicable visa requirements well in advance. Invitation letters,
        if available, should be requested from the conference organisers after following the official registration
        and eligibility process.
      </p>
      <p>
        <Ext href="https://indianvisaonline.gov.in/">Official Indian Visa Portal</Ext>
      </p>
      <p className={s.small}>
        For updates, refer to this website and communications from the organising committee. Do not rely on links or
        requirements from previous editions unless they are confirmed for 2027.
      </p>
    </Page>
  );
}
