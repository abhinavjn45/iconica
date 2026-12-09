import { Note, Page, Title, btn, s } from "@/components/blocks";
import { conference } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Call for Sponsors",
  description:
    "Partner with ICONICA 2027 and connect with a community working across intelligent computing, emerging technologies and real-world innovation.",
  path: "/sponsors/",
});

export default function Sponsors() {
  return (
    <Page
      a="Call for"
      b="Sponsors"
      section="partners"
      path="/sponsors/"
      intro="Partner with the Second International Conference on Next-Gen Intelligent Computing and Applications and connect with a community working across intelligent computing, emerging technologies and real-world innovation."
    >
      <p>
        ICONICA invites companies, technology providers, research organisations, publishers and public-sector
        institutions to explore sponsorship and partnership opportunities. Your support can help create an engaging
        forum for knowledge exchange, research dissemination and collaboration between academia and industry.
      </p>
      <p>
        Partnerships can be tailored to an organisation’s goals, including visibility among conference participants,
        showcasing technologies, supporting student engagement or contributing to selected conference activities.
      </p>
      <h3 className={s.sub}>Why support ICONICA?</h3>
      <ul className={s.bullets}>
        <li>Engage with researchers and emerging talent</li>
        <li>Showcase products, services and solutions</li>
        <li>Support research and innovation activities</li>
        <li>Explore academic–industry collaboration</li>
      </ul>

      <Title a="Sponsorship and" b="Partnership Categories" />
      <p>
        Organisations may enquire about one or more of the following engagement opportunities. Specific benefits and
        packages will be shared by the organising committee.
      </p>
      <div className={s.tableWrap}>
        <table>
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col">Scope</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Corporate partners</th><td>Build strategic connections around intelligent computing, applied research, emerging technology and industry–academia collaboration.</td></tr>
            <tr><th scope="row">Technology and exhibition partners</th><td>Present products, platforms, tools and technology demonstrations to conference participants and invited guests.</td></tr>
            <tr><th scope="row">Government and CSR partners</th><td>Support initiatives that encourage research, digital capability, technology awareness and wider community impact.</td></tr>
            <tr><th scope="row">Publication partners</th><td>Explore appropriate collaborations with academic publishers, journals and research dissemination organisations.</td></tr>
            <tr><th scope="row">Branding and session sponsors</th><td>Enquire about visibility opportunities associated with selected sessions, conference materials or approved event activities.</td></tr>
            <tr><th scope="row">Hospitality and event partners</th><td>Support delegate experience through suitable travel, accommodation, event logistics or hospitality-related services.</td></tr>
          </tbody>
        </table>
      </div>
      <Note>
        Sponsorship categories describe possible collaboration routes, not confirmed sponsorship packages.
        Deliverables, branding placements, eligibility and any financial commitments will be set out in the official
        sponsorship prospectus.
      </Note>

      <Title a="Opportunities for" b="Engagement" />
      <p>Depending on the agreed partnership and the final conference plan, possible opportunities may include:</p>
      <dl className={s.defs}>
        <div>
          <dt>Brand visibility</dt>
          <dd>Recognition on approved conference communication channels, event materials or venue displays, as agreed.</dd>
        </div>
        <div>
          <dt>Technology showcase</dt>
          <dd>Potential exhibition or demonstration opportunities for relevant products, services and research solutions.</dd>
        </div>
        <div>
          <dt>Community engagement</dt>
          <dd>Connect with researchers, faculty members, students and professionals interested in intelligent computing.</dd>
        </div>
        <div>
          <dt>Knowledge exchange</dt>
          <dd>Explore opportunities to contribute to approved discussions, technical activities or industry-facing sessions.</dd>
        </div>
      </dl>

      <Title a="Become a" b="Conference Partner" />
      <p>
        Contact the organising team to discuss your organisation’s objectives, potential engagement options and the
        official sponsorship information for ICONICA 2027.
      </p>
      <p className={s.btns}>
        <a className={btn.primary} href={`mailto:${conference.email}?subject=ICONICA%202027%20Sponsorship%20Enquiry`}>
          Enquire about sponsorship
        </a>
      </p>
    </Page>
  );
}
