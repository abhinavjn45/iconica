import { btn, DataTable, Ext, Page, s, Title } from "@/components/blocks";
import { media } from "@/content/site";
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
      <img src={media("/images/ieee-logo.svg")} alt="IEEE" width={150} height={84} style={{ height: 84, width: "auto" }} />
      <p>
        IEEE is a global technical professional organisation dedicated to advancing technology for the benefit of
        humanity. Through publications, conferences, standards and professional learning, IEEE connects people and
        ideas across engineering, computing and technology.
      </p>
      <DataTable
        head={["IEEE at a glance", "Figure"]}
        rows={[
          ["Members", "533,000+"],
          ["Countries", "190+"],
          ["Conferences and events a year", "2,000+"],
          ["Documents in IEEE Xplore", "7 million+"],
          ["Technical societies", "39"],
          ["Active standards", "1,358"],
        ].map(([name, text]) => ({ key: name, cells: [name, text] }))}
      />
      <p className={s.small}>
        Source: <Ext href="https://www.ieee.org/about/at-a-glance">IEEE at a Glance</Ext>, updated March 2026.
      </p>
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
        activities, technical engagement and student participation. Established in 1976, the Section marked its 50th
        anniversary in 2026 and launched Mission 31, its flagship initiative for the year, to build an inclusive IEEE
        presence across all 31 districts of Karnataka.
      </p>
      <p>
        <Ext href="https://ieeebangalore.org/">Visit IEEE Bangalore Section</Ext>
      </p>
      <p className={s.small}>
        Sources: <Ext href="https://ieeebangalore.org/about/">About IEEE Bangalore Section</Ext> and the{" "}
        <Ext href="https://ieeebangalore.org/message-from-chair/">2026 Chair’s Message</Ext>.
      </p>
    </Page>
  );
}
