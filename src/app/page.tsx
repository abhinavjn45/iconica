import Link from "next/link";
import Axis from "@/components/Axis";
import { DaysTo } from "@/components/AxisNow";
import Portrait from "@/components/Portrait";
import { Eyebrow } from "@/components/ui";
import { committees } from "@/content/committee";
import { conference, tracks } from "@/content/site";

export default function Home() {
  const chairs = committees[1].people;

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <Eyebrow>{conference.short} · Second International Conference on</Eyebrow>
            <h1>Next-Gen Intelligent Computing and Applications</h1>
            <p className="hero-by">
              Organised by the Centre for Artificial Intelligence and the Department of Computer Science, CHRIST
              (Deemed to be University), Bengaluru. Technically co-sponsored by IEEE Bangalore Section and IEEE
              Computational Intelligence Society.
            </p>
            <div className="btns">
              <Link className="btn btn-primary" href="/call-for-papers/">
                Call for Papers
              </Link>
              <Link className="btn btn-line" href="/programme/">
                Activities at a Glance
              </Link>
            </div>
            <dl className="hero-facts">
              <div>
                <dt>Dates</dt>
                <dd>{conference.dates}</dd>
              </div>
              <div>
                <dt>Venue</dt>
                <dd>CHRIST (Deemed to be University), Bengaluru</dd>
              </div>
            </dl>
          </div>
          <figure className="hero-figure">
            <img
              src="/images/campus.jpg"
              alt="Central Campus of CHRIST (Deemed to be University), Bengaluru"
              width={1440}
              height={802}
            />
            <figcaption>Central Campus, CHRIST (Deemed to be University), Bengaluru</figcaption>
          </figure>
        </div>
      </section>

      <section className="dates-band" aria-labelledby="dates-h">
        <div className="wrap">
          <div className="dates-head">
            <div>
              <Eyebrow>Key dates</Eyebrow>
              <h2 id="dates-h">From submission to conference</h2>
            </div>
            <DaysTo />
          </div>
          <Axis />
          <p className="dates-foot">
            Any changes or extensions will be announced on this website. <Link href="/important-dates/">Important dates →</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <Eyebrow>About the conference</Eyebrow>
            <p className="statement">
              An academic forum for research in artificial intelligence, computational intelligence, data-driven
              systems and emerging computing architectures.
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
                About ICONICA 2027
              </Link>
            </p>
          </div>
          <dl className="ledger">
            <div>
              <dt>Organised by</dt>
              <dd>Centre for Artificial Intelligence and Department of Computer Science, CHRIST (Deemed to be University)</dd>
            </div>
            <div>
              <dt>Technical co-sponsors</dt>
              <dd>
                <Link href="/ieee/">IEEE Bangalore Section</Link> and{" "}
                <Link href="/ieee-cis/">IEEE Computational Intelligence Society</Link>
              </dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd>Peer-reviewed technical sessions, invited talks, industry forums and student innovation platforms</dd>
            </div>
            <div>
              <dt>Previous edition</dt>
              <dd>
                <a href={conference.proceedings2026} target="_blank" rel="noopener">
                  ICONICA 2026 proceedings on IEEE Xplore
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section section-panel">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>Research tracks</Eyebrow>
              <h2 className="title">Eight areas of intelligent computing</h2>
            </div>
            <p>
              Indicative topics from the previous edition. The confirmed scope will be published in the{" "}
              <Link href="/call-for-papers/">Call for Papers</Link>.
            </p>
          </div>
          <ol className="index">
            {tracks.map((t, i) => (
              <li key={t}>
                <span>T{String(i + 1).padStart(2, "0")}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>Conference leadership</Eyebrow>
              <h2 className="title">General and conference chairs</h2>
            </div>
            <p>
              <Link className="more" href="/committee/">
                Full organising committee
              </Link>
            </p>
          </div>
          <ul className="pf-row">
            {chairs.map((p) => (
              <Portrait key={p.name} person={p} variant="lead" />
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tight">
        <div className="wrap">
          <div className="partners">
            <div>
              <span className="label">Organised by</span>
              <img src="/images/christ-logo.png" alt="CHRIST (Deemed to be University)" width={190} height={60} />
              <p>Centre for Artificial Intelligence and Department of Computer Science</p>
            </div>
            <div>
              <span className="label">Technically co-sponsored by</span>
              <img src="/images/ieee-logo.svg" alt="IEEE" width={107} height={60} />
              <p>IEEE Bangalore Section and IEEE Computational Intelligence Society</p>
            </div>
            <div>
              <span className="label">With</span>
              <img src="/images/thws-logo.png" alt="THWS" width={120} height={60} />
              <p>Technical University of Applied Sciences Würzburg-Schweinfurt</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-panel">
        <div className="wrap split split-even">
          <div>
            <Eyebrow>Venue and travel</Eyebrow>
            <h2 className="title">CHRIST (Deemed to be University), Bengaluru</h2>
            <p>
              Established in 1969 and administered by the Carmelites of Mary Immaculate (CMI). Bengaluru is served by
              Kempegowda International Airport (BLR) and by rail and inter-city bus.
            </p>
            <address>
              Dharmaram College Post, Hosur Road,
              <br />
              Bengaluru – 560029, Karnataka, India
            </address>
            <div className="btns">
              <Link className="btn btn-dark" href="/venue/">
                Venue and Travel
              </Link>
              <a className="btn btn-line" href={conference.directions} target="_blank" rel="noopener">
                Open directions
              </a>
            </div>
          </div>
          <div>
            <Eyebrow>Call for sponsors</Eyebrow>
            <h2 className="title">Partner with ICONICA 2027</h2>
            <p>
              Companies, technology providers, research organisations, publishers and public-sector institutions are
              invited to explore sponsorship and partnership opportunities.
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

      <section className="closing">
        <div className="wrap">
          <h2>Full papers are due 31 May 2027.</h2>
          <div className="btns">
            <Link className="btn btn-primary" href="/call-for-papers/">
              Call for Papers
            </Link>
            <Link className="btn btn-line" href="/submission-guidelines/">
              Guidelines for Submission
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
