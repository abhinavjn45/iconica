import { Ext, Note, Page, Title, s } from "@/components/blocks";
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
        category once it is made available.
      </p>
      <Note title="2027 fees are not yet confirmed">
        The fee amounts and payment details from ICONICA 2026 have not been carried forward as 2027 rates. Please
        check this page for the official fee schedule before making a payment.
      </Note>

      <Title a="Registration" b="Fee Structure" />
      <div className={s.tableWrap}>
        <table>
          <thead>
            <tr>
              <th scope="col">Registration category</th>
              <th scope="col">Indian delegates (INR)</th>
              <th scope="col">International delegates (USD)</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c}>
                <th scope="row">{c}</th>
                <td className={s.tba}>To be announced</td>
                <td className={s.tba}>To be announced</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.small}>
        The final schedule will specify Indian and international delegate fees, early-bird and regular deadlines, and
        any author-specific conditions. Any GST or other taxes, additional-page charges, membership eligibility
        conditions and early-bird cut-off dates will be specified in the official 2027 registration notice.
      </p>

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
        The 2027 refund and cancellation policy, accommodation arrangements, travel guidance and any guest-house
        availability will be announced by the organisers. Please do not assume that policies from the previous edition
        apply to ICONICA 2027.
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
