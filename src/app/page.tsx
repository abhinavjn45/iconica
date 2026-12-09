import Link from "next/link";
import Portrait from "@/components/Portrait";
import { ArrowList, Title } from "@/components/ui";
import { committees } from "@/content/committee";
import { conference, importantDates, tracks } from "@/content/site";

const quickLinks = [
  { label: "Call for Papers", href: "/call-for-papers/" },
  { label: "Guidelines for Submission", href: "/submission-guidelines/" },
  { label: "Important Dates", href: "/important-dates/" },
  { label: "Registration and Fee", href: "/registration/" },
  { label: "Venue and Travel", href: "/venue/" },
  { label: "Organising Committee", href: "/committee/" },
  { label: "Call for Sponsors", href: "/sponsors/" },
];

export default function Home() {
  const chairs = committees[1].people;

  return (
    <>
      <section className="hero hero-photo">
        <div className="wrap">
          <p className="hero-edition">{conference.edition}</p>
          <h1>
            Next-Gen Intelligent Computing <span>and Applications</span>
          </h1>
          <p className="hero-when">
            {conference.short} · {conference.dates} · {conference.city}
          </p>
          <p className="hero-by">
            Organised by the Centre for Artificial Intelligence and the Department of Computer Science, CHRIST (Deemed
            to be University), Bengaluru. Technically co-sponsored by IEEE Bangalore Section and IEEE Computational
            Intelligence Society.
          </p>
          <div className="btns">
            <Link className="btn btn-amber" href="/call-for-papers/">
              Call for Papers
            </Link>
            <Link className="btn btn-navy" href="/important-dates/">
              Important Dates
            </Link>
            <Link className="btn btn-line" href="/programme/">
              Activities at a Glance
            </Link>
          </div>
        </div>
        <figure className="hero-figure">
          <img src="/images/campus.jpg" alt="Central Campus of CHRIST (Deemed to be University), Bengaluru" width={1440} height={802} />
        </figure>
      </section>

      <div className="wrap">
        <dl className="facts">
          <div>
            <dt>Conference dates</dt>
            <dd>25–26 November 2027</dd>
          </div>
          <div>
            <dt>Full paper submission</dt>
            <dd>31 May 2027</dd>
          </div>
          <div>
            <dt>Notification of acceptance</dt>
            <dd>06 September 2027</dd>
          </div>
          <div>
            <dt>Camera-ready paper</dt>
            <dd>15 October 2027</dd>
          </div>
        </dl>
      </div>

      <section className="section">
        <div className="wrap cols">
          <div className="flow">
            <Title a="About" b="ICONICA 2027" />
            <p>
              The International Conference on Next-Gen Intelligent Computing and Applications (ICONICA 2027) is an
              academic forum dedicated to advancing research in artificial intelligence, computational intelligence,
              data-driven systems and emerging computing architectures.
            </p>
            <p>
              The conference brings together researchers, academicians, industry experts and practitioners through
              peer-reviewed technical sessions, invited talks, industry forums and student innovation platforms. Its
              themes span intelligent computing foundations, data intelligence, distributed systems, scalable
              architectures, ethical AI frameworks and applied intelligent systems across healthcare, smart
              infrastructure, finance and sustainability.
            </p>
            <p>
              <Link className="more" href="/about/">
                Read more about the conference
              </Link>
            </p>
          </div>
          <div>
            <Title as="h3" a="Quick" b="Links" />
            <div style={{ marginTop: 12 }}>
              <ArrowList links={quickLinks} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-pale">
        <div className="wrap cols cols-even">
          <div className="flow">
            <Title a="Important" b="Dates" />
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Milestone</th>
                    <th scope="col">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {importantDates.map((d) => (
                    <tr key={d.event}>
                      <th scope="row">{d.event}</th>
                      <td className="date">{d.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small">
              Any changes or extensions will be announced on this website.{" "}
              <Link href="/important-dates/">Full timeline</Link>
            </p>
          </div>
          <div className="flow">
            <Title a="Research" b="Tracks" />
            <ul className="tracks">
              {tracks.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="small">
              Indicative topics from the previous edition. The confirmed scope will be published in the{" "}
              <Link href="/call-for-papers/">Call for Papers</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap flow">
          <Title a="Conference" b="Leadership" />
          <ul className="portraits portraits-lg">
            {chairs.map((p) => (
              <Portrait key={p.name} person={p} />
            ))}
          </ul>
          <p>
            <Link className="more" href="/committee/">
              View the full organising committee
            </Link>
          </p>
        </div>
      </section>

      <section className="section section-pale">
        <div className="wrap flow">
          <Title a="Organisers and" b="Technical Co-Sponsors" />
          <div className="logos-caption">
            <div>
              <img src="/images/christ-logo.png" alt="CHRIST (Deemed to be University)" width={190} height={60} />
              <span className="label">Organised by</span>
              <p>
                Centre for Artificial Intelligence and Department of Computer Science, CHRIST (Deemed to be
                University), Bengaluru
              </p>
            </div>
            <div>
              <img src="/images/ieee-logo.svg" alt="IEEE" width={107} height={60} />
              <span className="label">Technically co-sponsored by</span>
              <p>IEEE Bangalore Section and IEEE Computational Intelligence Society</p>
            </div>
            <div>
              <img src="/images/thws-logo.png" alt="THWS" width={120} height={60} />
              <span className="label">With</span>
              <p>THWS, Technical University of Applied Sciences Würzburg-Schweinfurt</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap cols cols-even">
          <div className="flow">
            <Title a="Venue and" b="Travel" />
            <p>
              ICONICA 2027 is hosted by CHRIST (Deemed to be University), established in 1969 and administered by the
              Carmelites of Mary Immaculate (CMI). Bengaluru is served by Kempegowda International Airport (BLR) and
              by rail and inter-city bus.
            </p>
            <address>
              Dharmaram College Post, Hosur Road,
              <br />
              Bengaluru – 560029, Karnataka, India
            </address>
            <div className="btns">
              <Link className="btn btn-navy" href="/venue/">
                Venue and Travel
              </Link>
              <a className="btn btn-line" href={conference.directions} target="_blank" rel="noopener">
                Open directions
              </a>
            </div>
          </div>
          <div className="flow">
            <Title a="Call for" b="Sponsors" />
            <p>
              Companies, technology providers, research organisations, publishers and public-sector institutions are
              invited to explore sponsorship and partnership opportunities with ICONICA 2027.
            </p>
            <div className="btns">
              <Link className="btn btn-line" href="/sponsors/">
                Sponsorship categories
              </Link>
              <a className="btn btn-line" href={`mailto:${conference.email}`}>
                {conference.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
