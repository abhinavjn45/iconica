import Link from "next/link";
import { Ext, Page, Title, s } from "@/components/blocks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About ICONICA 2027",
  description:
    "About ICONICA 2027, the Second International Conference on Next-Gen Intelligent Computing and Applications, organised by the Department of Computer Science and Centre for Artificial Intelligence, CHRIST (Deemed to be University), Bengaluru.",
  path: "/about/",
});

export default function About() {
  return (
    <Page
      a="About"
      b="ICONICA 2027"
      section="about"
      path="/about/"
      intro="ICONICA 2027 brings together researchers, academicians, industry experts and practitioners to advance the frontiers of intelligent computing."
    >
      <p>
        The International Conference on Next-Gen Intelligent Computing and Applications (ICONICA 2027) is designed as a
        high-impact academic forum dedicated to advancing research in artificial intelligence, computational
        intelligence, data-driven systems and emerging computing architectures. The conference fosters rigorous
        scholarship, interdisciplinary dialogue and responsible innovation in the era of AI-driven transformation.
      </p>
      <p>
        The conference creates a structured environment where theoretical advances meet real-world applications.
        Through peer-reviewed technical sessions, invited talks, industry forums and student innovation platforms,
        ICONICA aims to support a comprehensive research ecosystem.
      </p>
      <p>
        The thematic focus spans intelligent computing foundations, data intelligence, distributed systems, scalable
        architectures, ethical AI frameworks and applied intelligent systems across healthcare, smart infrastructure,
        finance and sustainability. The conference encourages scholarly exchange, cross-disciplinary dialogue and
        long-term collaboration to help shape the next decade of computational innovation.
      </p>

      <Title a="Vision and" b="Purpose" />
      <p>
        Four complementary priorities shape the conference’s commitment to research, responsible innovation and
        practical impact.
      </p>
      <dl className={s.defs}>
        <div>
          <dt>Interdisciplinary growth</dt>
          <dd>Encouraging research that connects computing with healthcare, economics, sustainability and governance.</dd>
        </div>
        <div>
          <dt>Responsible AI</dt>
          <dd>Promoting fairness, transparency, privacy and accountable deployment of intelligent systems.</dd>
        </div>
        <div>
          <dt>Global visibility</dt>
          <dd>Providing a platform for researchers and doctoral scholars to disseminate discoveries and exchange ideas.</dd>
        </div>
        <div>
          <dt>Industry synthesis</dt>
          <dd>Bridging foundational research with scalable industrial applications and innovation ecosystems.</dd>
        </div>
      </dl>

      <Title a="Academic" b="Rigour" />
      <p>
        ICONICA 2027 aims to uphold high standards of scholarly integrity. Submissions are intended to undergo a
        double-blind peer-review process conducted by domain experts to assess originality, methodological clarity,
        technical soundness and relevance to the conference themes.
      </p>
      <h3 className={s.sub}>Review criteria</h3>
      <ul className={s.bullets}>
        <li>Originality and novelty</li>
        <li>Technical soundness</li>
        <li>Methodological clarity</li>
        <li>Relevance to core themes</li>
        <li>Significance of contribution</li>
      </ul>
      <p>
        <Link className={s.more} href="/submission-guidelines/">
          Guidelines for submission
        </Link>
      </p>

      <Title a="Hosted by" b="CHRIST (Deemed to be University)" />
      <p>
        CHRIST (Deemed to be University), Bengaluru, was established in 1969 and is administered by the Carmelites of
        Mary Immaculate (CMI). Founded on the educational vision of St Kuriakose Elias Chavara, the institution has
        consistently contributed to higher education through innovative curricula, interdisciplinary learning and
        global engagement.
      </p>
      <p>
        With students representing all Indian states and over 60 countries, the campus exemplifies multicultural
        academic engagement. Hosting ICONICA 2027 aligns with the University’s commitment to research, innovation and
        the advancement of intelligent computing.
      </p>
      <p>
        <Ext href="https://christuniversity.in/history">History and milestones of CHRIST (Deemed to be University)</Ext>
      </p>
    </Page>
  );
}
