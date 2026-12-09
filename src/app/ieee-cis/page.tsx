import { Page, Title, btn, s } from "@/components/blocks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "IEEE Computational Intelligence Society",
  description:
    "The IEEE Computational Intelligence Society is a technical co-sponsor of ICONICA 2027: neural networks, fuzzy systems and evolutionary computation.",
  path: "/ieee-cis/",
});

export default function IeeeCis() {
  return (
    <Page
      a="IEEE Computational"
      b="Intelligence Society"
      section="about"
      path="/ieee-cis/"
      intro="Technical co-sponsor of ICONICA 2027."
    >
      <p>
        The IEEE Computational Intelligence Society (IEEE CIS) focuses on the theory, design and development of
        biologically and linguistically motivated computational paradigms, including neural networks, connectionist
        systems, genetic algorithms and fuzzy logic.
      </p>
      <p className={s.btns}>
        <a className={btn.dark} href="https://cis.ieee.org/" target="_blank" rel="noopener">Global CIS website</a>
        <a className={btn.line} href="https://cis-ieeebangalore-org.vercel.app/" target="_blank" rel="noopener">CIS Bangalore Chapter</a>
      </p>

      <Title a="About the" b="Society" />
      <p>
        Computational intelligence explores approaches to computation and problem-solving inspired by biological
        systems, adaptive behaviour and the handling of uncertainty. The Society supports the theory, design,
        application and development of computational intelligence, including neural networks, evolutionary
        computation, fuzzy systems and related techniques.
      </p>
      <p>
        These paradigms provide tools for addressing complex problems where learning, adaptation, optimisation and
        reasoning under uncertainty are important. Their applications span research and practice across a wide range
        of technical domains.
      </p>

      <Title a="Technical" b="Focus Areas" />
      <dl className={s.defs}>
        <div>
          <dt>Neural networks</dt>
          <dd>Connectionist systems, deep learning and computational models inspired by biological neural architectures.</dd>
        </div>
        <div>
          <dt>Fuzzy systems</dt>
          <dd>Fuzzy logic, approximate reasoning and methods for working with linguistic information and uncertainty.</dd>
        </div>
        <div>
          <dt>Evolutionary computing</dt>
          <dd>Genetic algorithms, swarm intelligence and evolutionary methods for search and optimisation.</dd>
        </div>
      </dl>

      <Title a="IEEE CIS" b="Bangalore Chapter" />
      <p>
        The Bangalore Chapter connects the computational intelligence community across academic and professional
        settings. It offers a local point of engagement for people interested in intelligent computing, research
        exchange and professional development, including technical workshops and seminars and mentorship for students
        and researchers.
      </p>
      <dl className={s.defs}>
        <div>
          <dt>Summer and winter schools</dt>
          <dd>Intensive learning opportunities in computational intelligence and related areas, subject to the chapter’s published programme.</dd>
        </div>
        <div>
          <dt>Distinguished Lecturer Programme</dt>
          <dd>Opportunities to engage with experienced researchers and practitioners and explore developments in neural networks, machine learning and computational intelligence.</dd>
        </div>
      </dl>
    </Page>
  );
}
