import { ArrowRight, ArrowUpRight, CalendarDays, MapPin, Navigation } from "lucide-react";
import Link from "next/link";
import Axis from "@/components/Axis";
import { DaysTo } from "@/components/AxisNow";
import { btn, Eyebrow, s, title } from "@/components/blocks";
import Portrait from "@/components/Portrait";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { committees } from "@/content/committee";
import { conference, tracks } from "@/content/site";
import { abs, jsonLd, shareImage, siteDescription } from "@/lib/seo";
import { cn } from "@/lib/utils";

const label = "font-mono text-[0.66rem] font-medium tracking-[0.09em] text-muted-foreground uppercase";

// The conference as an event, so that search engines can show its dates and venue.
const eventData = {
  "@context": "https://schema.org",
  "@type": "Event",
  "@id": abs("/#event"),
  name: `${conference.short}: ${conference.edition} ${conference.title}`,
  alternateName: conference.short,
  description: siteDescription,
  url: abs("/"),
  image: [abs(shareImage.url)],
  startDate: "2027-11-25",
  endDate: "2027-11-26",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  inLanguage: "en",
  location: {
    "@type": "Place",
    name: "CHRIST (Deemed to be University)",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dharmaram College Post, Hosur Road",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560029",
      addressCountry: "IN",
    },
  },
  organizer: { "@id": abs("/#organizer") },
  about: tracks,
};

export default function Home() {
  const chairs = committees[1].people;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(eventData)} />
      <section className="border-b">
        <div className="wrap band grid items-center gap-[clamp(28px,5vw,72px)] min-[861px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <Badge variant="outline" className="mb-5 h-auto gap-2 bg-card py-1 pr-3 pl-1 text-[0.78rem] font-normal">
              <span className="rounded-full bg-primary px-2 py-0.5 text-[0.7rem] font-medium text-primary-foreground">
                {conference.short}
              </span>
              Second International Conference on
            </Badge>
            <h1 className="font-heading text-[clamp(2.15rem,4.6vw,3.9rem)] leading-[1.03] font-medium tracking-[-0.024em] text-balance">Next-Gen Intelligent Computing and Applications</h1>
            <p className="mt-[22px] max-w-[38em] text-[1.08rem] text-muted-foreground">
              Organised by the Centre for Artificial Intelligence and the Department of Computer Science, CHRIST
              (Deemed to be University), Bengaluru. Technically co-sponsored by IEEE Bangalore Section and IEEE
              Computational Intelligence Society.
            </p>
            <div className={cn(s.btns, "mt-7")}>
              <Link className={cn(btn.primary, "h-11 px-5")} href="/call-for-papers/">
                Call for Papers <ArrowRight aria-hidden="true" />
              </Link>
              <Link className={cn(btn.line, "h-11 px-5")} href="/programme/">
                Activities at a Glance
              </Link>
            </div>
            <dl className="mt-9 flex flex-wrap gap-3">
              <div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-xs">
                <CalendarDays className="size-5 text-primary" aria-hidden="true" />
                <div>
                  <dt className={label}>Dates</dt>
                  <dd className="text-[0.95rem] font-medium">{conference.dates}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-xs">
                <MapPin className="size-5 text-primary" aria-hidden="true" />
                <div>
                  <dt className={label}>Venue</dt>
                  <dd className="text-[0.95rem] font-medium">CHRIST (Deemed to be University), Bengaluru</dd>
                </div>
              </div>
            </dl>
          </div>
          <figure className="max-[860px]:order-first">
            <img
              src="/images/campus.jpg"
              alt="Central Campus of CHRIST (Deemed to be University), Bengaluru"
              width={1440}
              height={802}
              className="aspect-[4/4.5] w-full rounded-[18px] object-cover object-[38%_center] shadow-[0_18px_40px_-18px_rgba(17,26,46,0.35)] max-[860px]:aspect-[16/8]"
            />
            <figcaption className="mt-2.5 font-mono text-[0.68rem] tracking-[0.06em] text-muted-foreground uppercase">Central Campus, CHRIST (Deemed to be University), Bengaluru</figcaption>
          </figure>
        </div>
      </section>

      <section className="band bg-deep text-white" aria-labelledby="dates-h">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <Eyebrow className="text-gold">Key dates</Eyebrow>
              <h2 id="dates-h" className={title.h2}>From submission to conference</h2>
            </div>
            <DaysTo />
          </div>
          <Axis />
          <p className="text-[0.9rem] text-[#aab6cc]">
            Any changes or extensions will be announced on this website.{" "}
            <Link href="/important-dates/" className="text-white underline underline-offset-[3px]">Important dates →</Link>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid items-start gap-[clamp(32px,6vw,88px)] min-[861px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <Eyebrow>About the conference</Eyebrow>
            <p className="font-heading text-[clamp(1.45rem,2.3vw,1.85rem)] leading-[1.28] tracking-[-0.012em] text-pretty">
              An academic forum for research in artificial intelligence, computational intelligence, data-driven
              systems and emerging computing architectures.
            </p>
            <p className="mt-5">
              The conference brings together researchers, academicians, industry experts and practitioners through
              peer-reviewed technical sessions, invited talks, industry forums and student innovation platforms. Its
              themes span intelligent computing foundations, data intelligence, distributed systems, scalable
              architectures, ethical AI frameworks and applied intelligent systems across healthcare, smart
              infrastructure, finance and sustainability.
            </p>
            <p className="mt-6">
              <Link className={btn.line} href="/about/">
                About ICONICA 2027 <ArrowRight aria-hidden="true" />
              </Link>
            </p>
          </div>
          <Card className="gap-0 py-1 shadow-xs">
            <CardContent>
              <dl className="divide-y [&>div]:py-3.5 [&_dd]:mt-1 [&_dd]:text-[0.95rem] [&_dd]:leading-snug">
                <div>
                  <dt className={label}>Organised by</dt>
                  <dd>Centre for Artificial Intelligence and Department of Computer Science, CHRIST (Deemed to be University)</dd>
                </div>
                <div>
                  <dt className={label}>Technical co-sponsors</dt>
                  <dd>
                    <Link href="/ieee/">IEEE Bangalore Section</Link> and{" "}
                    <Link href="/ieee-cis/">IEEE Computational Intelligence Society</Link>
                  </dd>
                </div>
                <div>
                  <dt className={label}>Format</dt>
                  <dd>Peer-reviewed technical sessions, invited talks, industry forums and student innovation platforms</dd>
                </div>
                <div>
                  <dt className={label}>Previous edition</dt>
                  <dd>
                    <a href={conference.proceedings2026} target="_blank" rel="noopener">
                      ICONICA 2026 proceedings on IEEE Xplore
                    </a>
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="band border-y bg-muted">
        <div className="wrap">
          <div className="mb-[30px] flex flex-wrap items-end justify-between gap-x-12 gap-y-3.5">
            <div>
              <Eyebrow>Research tracks</Eyebrow>
              <h2 className={title.h2}>Eight areas of intelligent computing</h2>
            </div>
            <p className="max-w-[30em] text-[0.95rem] text-muted-foreground">
              Indicative topics from the previous edition. The confirmed scope will be published in the{" "}
              <Link href="/call-for-papers/">Call for Papers</Link>.
            </p>
          </div>
          <ol className="grid grid-cols-4 gap-4 max-[1000px]:grid-cols-2 max-[520px]:grid-cols-1">
            {tracks.map((t, i) => (
              <li key={t} className="flex">
                <Card className="w-full justify-between gap-8 shadow-xs transition-shadow hover:shadow-md max-[520px]:gap-3">
                  <CardHeader>
                    <Badge variant="secondary" className="bg-accent font-mono text-[0.68rem] tracking-[0.06em] text-accent-foreground">
                      T{String(i + 1).padStart(2, "0")}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="font-heading text-[1.15rem] leading-snug font-medium text-balance">{t}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="mb-[30px] flex flex-wrap items-end justify-between gap-x-12 gap-y-3.5">
            <div>
              <Eyebrow>Conference leadership</Eyebrow>
              <h2 className={title.h2}>General and conference chairs</h2>
            </div>
            <Link className={btn.line} href="/committee/">
              Full organising committee <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-4 gap-5 max-[900px]:grid-cols-2 max-[900px]:gap-3">
            {chairs.map((p) => (
              <Portrait key={p.name} person={p} />
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-[clamp(40px,4.6vw,64px)]">
        <div className="wrap grid grid-cols-3 gap-4 max-[860px]:grid-cols-1">
          {[
            { label: "Organised by", src: "/images/christ-logo.png", alt: "CHRIST (Deemed to be University)", w: 190, text: "Centre for Artificial Intelligence and Department of Computer Science" },
            { label: "Technically co-sponsored by", src: "/images/ieee-logo.svg", alt: "IEEE", w: 107, text: "IEEE Bangalore Section and IEEE Computational Intelligence Society" },
            { label: "With", src: "/images/thws-logo.png", alt: "THWS", w: 120, text: "Technical University of Applied Sciences Würzburg-Schweinfurt" },
          ].map((p) => (
            <Card key={p.label} className="gap-4 shadow-xs">
              <CardHeader>
                <p className={label}>{p.label}</p>
              </CardHeader>
              <CardContent>
                <img src={p.src} alt={p.alt} width={p.w} height={60} className="h-[54px] w-auto" />
                <p className="mt-4 text-[0.92rem] leading-snug text-muted-foreground">{p.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="band border-y bg-muted">
        <div className="wrap grid grid-cols-2 gap-5 max-[860px]:grid-cols-1">
          <Card className="gap-4 p-2 shadow-xs">
            <CardHeader>
              <Eyebrow>Venue and travel</Eyebrow>
              <CardTitle className="font-heading text-[1.6rem] leading-tight font-medium">
                <h2>CHRIST (Deemed to be University), Bengaluru</h2>
              </CardTitle>
              <CardDescription className="text-[0.98rem] text-foreground/80">
                Established in 1969 and administered by the Carmelites of Mary Immaculate (CMI). Bengaluru is served by
                Kempegowda International Airport (BLR) and by rail and inter-city bus.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-5">
              <address className="flex gap-3 text-[0.95rem]">
                <MapPin className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  Dharmaram College Post, Hosur Road,
                  <br />
                  Bengaluru – 560029, Karnataka, India
                </span>
              </address>
              <div className={cn(s.btns, "mt-auto")}>
                <Link className={btn.dark} href="/venue/">
                  Venue and Travel
                </Link>
                <a className={btn.line} href={conference.directions} target="_blank" rel="noopener">
                  <Navigation aria-hidden="true" /> Open directions
                </a>
              </div>
            </CardContent>
          </Card>
          <Card className="gap-4 p-2 shadow-xs">
            <CardHeader>
              <Eyebrow>Call for sponsors</Eyebrow>
              <CardTitle className="font-heading text-[1.6rem] leading-tight font-medium">
                <h2>Partner with ICONICA 2027</h2>
              </CardTitle>
              <CardDescription className="text-[0.98rem] text-foreground/80">
                Companies, technology providers, research organisations, publishers and public-sector institutions are
                invited to explore sponsorship and partnership opportunities.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <div className={cn(s.btns, "mt-auto")}>
                <Link className={btn.line} href="/sponsors/">
                  Sponsorship categories
                </Link>
                <a className={btn.line} href={`mailto:${conference.email}`}>
                  {conference.email}
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 rounded-2xl bg-[#0e1d3a] px-[clamp(24px,4vw,56px)] py-[clamp(32px,4vw,52px)] text-white">
            <div>
              <p className="font-mono text-[0.7rem] font-medium tracking-[0.09em] text-[#d9b25a] uppercase">Submissions</p>
              <h2 className="mt-2 font-heading text-[clamp(1.7rem,3.2vw,2.5rem)] leading-tight font-medium tracking-tight">
                Full papers are due 31 May 2027.
              </h2>
            </div>
            <div className={s.btns}>
              <Link className={cn(btn.primary, "h-11 bg-white px-5 text-[#0e1d3a] hover:bg-white/90")} href="/call-for-papers/">
                Call for Papers <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                className={cn(btn.line, "h-11 border-white/30 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white")}
                href="/submission-guidelines/"
              >
                Guidelines for Submission <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
