import Link from "next/link";
import { DataTable, Ext, Page, s, Title } from "@/components/blocks";
import { conference } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Registration and Fee",
  description:
    "Registration categories, fee structure and payment instructions for ICONICA 2027. Fees for the 2027 edition will be published here when confirmed.",
  path: "/registration/",
});

const categories = [
  "IEEE Student Member",
  "Non-IEEE Student",
  "IEEE Professional Member",
  "Non-IEEE Professional",
  "Participant / Attendee (no paper presentation)",
];

export default function Registration() {
  return (
    <Page
      a="Registration"
      b="and Fee"
      section="authors"
      path="/registration/"
      intro="Registration categories, fee structure and payment instructions for the 2027 edition will be published here when confirmed by the organisers."
    >
      <p>
        Authors whose papers are accepted should follow the registration instructions and deadlines announced by
        ICONICA 2027. Participants attending without presenting a paper should use the appropriate registration
        category.
      </p>
      <Title a="Registration" b="Fee Structure" />
      <DataTable
        head={["Registration category", "Indian delegates (INR)", "International delegates (USD)"]}
        rows={categories.map((c) => ({ key: c, cells: [c, "To be announced", "To be announced"], className: ["", s.tba, s.tba] }))}
      />

      <Title a="Payment" b="Instructions" />
      <p>Use only payment instructions published through official ICONICA channels.</p>
      <dl className={s.defs}>
        <div>
          <dt>Indian delegates</dt>
          <dd>
            Accepted payment methods, bank details, payment references and receipt-submission instructions will be
            published with the official registration announcement. Payment details to be announced.
          </dd>
        </div>
        <div>
          <dt>International delegates</dt>
          <dd>
            Accepted international payment methods, currency, bank or wire-transfer details and any applicable
            transaction charges will be communicated by the organisers. Payment details to be announced.
          </dd>
        </div>
      </dl>

      <Title a="Before You" b="Register" />
      <ul className={s.bullets}>
        <li>Confirm the correct category and eligibility requirements.</li>
        <li>Check whether registration is required for every accepted paper and whether an author must present it.</li>
        <li>Review the registration deadline, taxes, inclusions and any additional-page charges.</li>
        <li>Keep the payment receipt and submit any required proof through the official process.</li>
        <li>Check the policy for certificates, conference materials, meals and workshop access.</li>
      </ul>
      <h3 className={s.sub}>IEEE membership</h3>
      <p>
        If a discounted IEEE-member registration category is offered for ICONICA 2027, registrants may be asked to
        provide valid membership details or proof. Eligibility and any discount will be defined in the official fee
        schedule. <Ext href="https://www.ieee.org/">Visit the IEEE website</Ext>
      </p>
      <h3 className={s.sub}>Refunds, cancellations and accommodation</h3>
      <p>
        The refund and cancellation policy, along with accommodation options for delegates, will be published on this
        page when registration opens. For getting to the campus, see <Link href="/venue/">Venue and Travel</Link>.
      </p>

      <Title a="Registration" b="Queries" />
      <p>
        Email the organising team at <a href={`mailto:${conference.email}`}>{conference.email}</a> for assistance with
        registration categories, payment instructions or receipts. ICONICA 2027 will be held on {conference.dates} in
        Bengaluru, India.
      </p>
    </Page>
  );
}
