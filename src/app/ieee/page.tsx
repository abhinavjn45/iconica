import { Ext, Page, Title, btn, s } from "@/components/blocks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About IEEE",
  description:
    "IEEE is a global technical professional organisation dedicated to advancing technology for the benefit of humanity. ICONICA 2027 is technically co-sponsored by IEEE Bangalore Section.",
  path: "/ieee/",
});

export default function Ieee() {
  return (
    <Page
      a="About"
      b="IEEE"
      section="about"
      path="/ieee/"
      intro="Advancing Technology for Humanity."
    >
      <img src="/images/ieee-logo.svg" alt="IEEE" width={150} height={84} style={{ height: 84, width: "auto" }} />
      <p>
        IEEE is a global technical professional organisation dedicated to advancing technology for the benefit of
        humanity. Through publications, conferences, standards and professional learning, IEEE connects people and
        ideas across engineering, computing and technology.
      </p>
      <div className={s.tableWrap}>
        <table>
          <thead>
            <tr>
              <th scope="col">IEEE at a glance*</th>
              <th scope="col">Figure</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Global members</th><td>450,000+</td></tr>
            <tr><th scope="row">Countries</th><td>160+</td></tr>
            <tr><th scope="row">Annual conferences</th><td>2,000+</td></tr>
            <tr><th scope="row">Documents in IEEE Xplore</th><td>5 million+</td></tr>
          </tbody>
        </table>
      </div>
      <p className={s.btns}>
        <a className={btn.dark} href="https://www.ieee.org/" target="_blank" rel="noopener">Explore IEEE</a>
        <a className={btn.line} href="https://www.ieee.org/membership/join" target="_blank" rel="noopener">Become a member</a>
        <a className={btn.line} href="https://www.ieee.org/membership/benefits/index.html" target="_blank" rel="noopener">Member benefits</a>
      </p>

      <Title a="A Global Legacy of" b="Innovation" />
      <p>
        Through highly cited publications, conferences, technology standards, and professional and educational
        activities, IEEE serves as a source of engineering, computing and technology knowledge around the world.
      </p>
      <dl className={s.defs}>
        <div>
          <dt>Standards development</dt>
          <dd>IEEE develops widely used technical standards, including standards associated with technologies such as Ethernet and Wi-Fi.</dd>
        </div>
        <div>
          <dt>IEEE Xplore Digital Library</dt>
          <dd>IEEE Xplore provides access to a large collection of technical literature, including journals, conference proceedings and standards.</dd>
        </div>
        <div>
          <dt>Professional community</dt>
          <dd>IEEE supports collaboration, knowledge exchange, professional development and technical communities around the world.</dd>
        </div>
        <div>
          <dt>Technical publications</dt>
          <dd>Journals, magazines, conference proceedings and other publications support the exchange of research and technical knowledge.</dd>
        </div>
        <div>
          <dt>Conferences and collaboration</dt>
          <dd>Technical conferences and professional events create opportunities to share findings, build connections and discuss emerging challenges.</dd>
        </div>
        <div>
          <dt>Awards and fellowships</dt>
          <dd>IEEE recognises technical contributions and professional achievements through awards, medals and elevation to IEEE Fellow.</dd>
        </div>
      </dl>

      <Title a="IEEE" b="Bangalore Section" />
      <p>
        The IEEE Bangalore Section connects members and technical communities across Karnataka through professional
        activities, technical engagement and student participation. The Section was established in 1976* and marked
        its golden jubilee in 2026*. Mission 31, a regional initiative of 2026, is an effort to expand IEEE’s presence
        across all 31 districts of Karnataka.
      </p>
      <p>
        <Ext href="https://ieeebangalore.org/">Visit IEEE Bangalore Section</Ext>
      </p>
      <p className={s.small}>
        *Figures and historical details are approximate. See ieee.org and ieeebangalore.org for current numbers.
      </p>
    </Page>
  );
}
