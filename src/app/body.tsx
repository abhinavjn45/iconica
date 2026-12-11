"use client";

import { ArrowRight, CalendarDays, Check, Landmark, MapPin, Navigation } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { btn, more, s, title } from "@/components/blocks";
import Countdown from "@/components/Countdown";
import CountUp from "@/components/CountUp";
import KeyDates from "@/components/KeyDates";
import OrgLinks, { QuietLink } from "@/components/OrgLinks";
import Portrait from "@/components/Portrait";
import Reveal from "@/components/Reveal";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useSite } from "@/components/LiveContent";
import type { Photo } from "@/content/site";
import { cn } from "@/lib/utils";

const label = "text-[0.68rem] font-medium tracking-[0.14em] text-muted-foreground uppercase";



/** One cell of the facts bar under the banner. */
function Fact({ icon, name, children }: { icon: ReactNode; name: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 bg-white px-[clamp(18px,2.2vw,28px)] py-6 [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-amber">
      {icon}
      <div>
        <dt className={label}>{name}</dt>
        <dd className="mt-1 text-[1.05rem] leading-snug font-semibold text-deep">{children}</dd>
      </div>
    </div>
  );
}

/** A section heading on a navy rule, with an optional note at the right. */
function RuleHead({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 border-t-2 border-deep pt-5">
      <h3 className={title.h3}>{children}</h3>
      {note ? <p className="max-w-[26em] border-l-2 border-amber pl-3 text-[0.8rem] leading-snug text-muted-foreground">{note}</p> : null}
    </div>
  );
}

const card = "rounded-xl shadow-none ring-0 border";

// How each kind of partner in the sheet is introduced on its card.
const partnerHeadings: Record<string, string> = {
  Organiser: "Organised by",
  "Technical co-sponsor": "Technically co-sponsored by",
  "Academic partner": "Academic partner",
  Sponsor: "Sponsor",
};

/** A card with a navy top edge: heading, text, and its actions in the footer. */
function Panel({ heading, children, actions }: { heading: string; children: ReactNode; actions: ReactNode }) {
  return (
    <Card className={cn(card, "lift gap-0 border-0 border-t-[3px] border-navy py-[clamp(24px,3vw,40px)] text-base [--card-spacing:clamp(24px,3vw,40px)]")}>
      <CardHeader className="gap-0">
        <CardTitle className={title.h3}>
          <h2>{heading}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">{children}</CardContent>
      <CardFooter className="flex-wrap gap-x-6 gap-y-3 border-0 bg-transparent px-(--card-spacing) pt-7 pb-(--card-spacing)">{actions}</CardFooter>
    </Card>
  );
}

/**
 * The people shown first under "Conference leadership", in order, then the rest of the conference
 * leadership from the sheet. `detail` and `image` replace what the sheet says, for this row only.
 */
const LEADERS: { name: string; detail?: string; image?: string }[] = [
  { name: "Dr Fr Jose C C", detail: "Vice Chancellor · CHRIST (Deemed to be University)" },
  { name: "Dr Fr Viju P D", detail: "Pro-Vice Chancellor · CHRIST (Deemed to be University)" },
  { name: "Dr Fr Jossy P George", image: "iconica/committee/dr-fr-jossy-p-george-stage" },
  { name: "Dr Anil Joseph Pinto", detail: "Registrar · CHRIST (Deemed to be University)" },
  { name: "Dr Joseph T V" },
];

const checks = "mt-4 grid gap-2 text-[0.92rem] [&_li]:flex [&_li]:gap-2.5 [&_svg]:mt-1 [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-amber";

/** The home page, kept up to date from the sheet while it is open. */
export default function HomeBody({ lastEdition }: { lastEdition: string | null }) {
  const { committees, conference, dateOf, featuredPhotos, industryPartners, media, partnerList, photoSrc, tracks } = useSite();
  const everyone = committees.flatMap((c) => c.people);
  const leaders = [
    ...LEADERS.flatMap(({ name, detail, image }) => {
      const p = everyone.find((q) => q.name === name);
      return p ? [{ ...p, image: image ? media(image, "", "c_limit,w_480,f_auto,q_auto") : p.image, detail: detail ?? [p.role, p.org].filter(Boolean).join(" · ") }] : [];
    }),
    ...committees[1].people.filter((p) => !LEADERS.some((l) => l.name === p.name)).map((p) => ({ ...p, detail: [p.role, p.org].filter(Boolean).join(" · ") })),
  ];
  const hasLastEdition = lastEdition !== null;

  return (
    <>
      {/* Banner: the campus photograph under a navy tint. */}
      <section className="relative overflow-hidden border-b-[3px] border-amber bg-deep text-white">
        <div className="kenburns absolute inset-0 bg-cover bg-[position:center_45%]" style={{ backgroundImage: `url(${media("/images/campus.jpg", "", "c_limit,w_2000,f_auto,q_auto")})` }} aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,19,48,0.92),rgba(8,19,48,0.72)_45%,rgba(8,19,48,0.4))] max-md:bg-none max-md:bg-deep/80" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-10 pt-[clamp(56px,9vw,150px)] pb-[clamp(110px,13vw,190px)] min-[1001px]:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h1 className="rise max-w-[12.5em] [--d:120ms] font-heading text-[clamp(2.5rem,6vw,5.1rem)] leading-[0.98] font-normal tracking-[-0.03em] text-balance">
              Next-Gen Intelligent Computing and Applications
            </h1>
            <p className="rise mt-6 max-w-[38em] text-[1.02rem] text-white/80 [--d:260ms]">
              A two-day international forum for peer-reviewed research on artificial intelligence, computational
              intelligence and the systems they power, from big data and edge computing to the Internet of Things,
              trustworthy AI and intelligent healthcare.
            </p>
            <div className={cn(s.btns, "rise mt-9 [--d:380ms]")}>
              <Link className={cn(btn.primary, "h-12 px-7 text-[0.94rem]")} href="/call-for-papers/">
                Submit Paper <ArrowRight aria-hidden="true" />
              </Link>
              <Link className={cn(btn.light, "h-12 px-7 text-[0.94rem]")} href="/about/">
                About the conference
              </Link>
            </div>
          </div>
          {/* The conference name set as a wordmark. */}
          <p className="rise flex flex-col items-center [--d:520ms] max-[1000px]:hidden" aria-hidden="true">
            <span className="font-heading text-[clamp(3.4rem,5.6vw,5.4rem)] leading-none tracking-[0.12em]">ICONICA</span>
            <span className="mt-3 flex w-full items-center gap-4 text-[1.9rem] leading-none font-light tracking-[0.3em] text-gold before:h-px before:flex-1 before:bg-white/60 after:h-px after:flex-1 after:bg-white/60">
              2027
            </span>
            <span className="mt-4 text-[0.66rem] font-medium tracking-[0.3em] uppercase">Intelligent Computing and Applications</span>
          </p>
        </div>
      </section>

      {/* Facts bar: sits across the bottom edge of the banner. */}
      <div className="rise wrap relative z-10 -mt-[58px] [--d:640ms] max-md:-mt-12">
        <Card className="block gap-0 rounded-xl p-0 shadow-[0_24px_48px_-28px_rgba(8,19,48,0.45)] ring-0">
          <dl className="grid grid-cols-[1fr_1.1fr_1.5fr_1.3fr] gap-px bg-border text-base max-[1000px]:grid-cols-2 max-sm:grid-cols-1">
          <Fact icon={<CalendarDays aria-hidden="true" />} name="Date">
            {conference.dates}
          </Fact>
          <Fact icon={<MapPin aria-hidden="true" />} name="Venue">
            <QuietLink href={conference.map}>CHRIST (Deemed to be University), Bengaluru</QuietLink>
          </Fact>
          <Fact icon={<Landmark aria-hidden="true" />} name="Organised by">
            <OrgLinks text={conference.organisers} quiet />
          </Fact>
          <Countdown />
          </dl>
        </Card>
      </div>

      <section className="band">
        <div className="wrap">
          <div className={cn(hasLastEdition && "grid items-center gap-x-[clamp(32px,5vw,72px)] gap-y-10 min-[901px]:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]")}>
          <Reveal className="max-w-[46em]">
            <h2 className={title.h2}>An academic forum for intelligent computing</h2>
            <p className="mt-5">
              ICONICA is the International Conference on Next-Gen Intelligent Computing and Applications, organised by the{" "}
              <OrgLinks text={conference.organisers} /> at CHRIST (Deemed to be University), Bengaluru. The 2027 edition takes place on {conference.dates}.
            </p>
            <p className="mt-3 text-[0.94rem] text-muted-foreground">
              It brings together researchers, academicians, industry experts and practitioners through peer-reviewed
              technical sessions, invited talks, industry forums and student innovation platforms, across artificial
              intelligence, computational intelligence, data-driven systems and emerging computing architectures.
            </p>
            <p className="mt-6">
              <Link className={more} href="/about/">
                About ICONICA 2027 <ArrowRight aria-hidden="true" />
              </Link>
            </p>
          </Reveal>
          {hasLastEdition ? (
            <Reveal delay={0.1} from="right">
              <figure className="overflow-hidden rounded-xl">
                <img
                  src={lastEdition ? media(lastEdition, "", "c_limit,w_1400,f_auto,q_auto") : undefined}
                  alt="ICONICA 2026, the previous edition of the conference"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl border-b-[3px] border-amber object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
                <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[0.82rem] text-muted-foreground">
                  <span>
                    <span className="text-foreground">ICONICA 2026.</span> From the previous edition.
                  </span>
                  <a href={conference.proceedings2026} target="_blank" rel="noopener">
                    Proceedings on IEEE Xplore
                  </a>
                </figcaption>
              </figure>
            </Reveal>
          ) : null}
          </div>

          <Reveal from="left" className="mt-14 grid gap-x-16 gap-y-10 min-[901px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <dl className="grid grid-cols-2 gap-6">
                {[
                  [String(tracks.length), "Research tracks", "From AI and machine learning to intelligent healthcare"],
                  ["2", "Days", "Technical sessions and invited talks"],
                ].map(([n, name, note]) => (
                  <div key={name} className="flex flex-col-reverse justify-end border-t-2 border-deep pt-2">
                    <dt>
                      <span className="block text-[0.9rem]">{name}</span>
                      <span className="block text-[0.8rem] text-muted-foreground">{note}</span>
                    </dt>
                    <dd className="mb-3 font-heading text-[clamp(3rem,5vw,4.2rem)] leading-none tracking-[-0.02em]">
                      <CountUp to={Number(n)} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <dl className="self-end border-t [&>div]:flex [&>div]:items-baseline [&>div]:justify-between [&>div]:gap-6 [&>div]:border-b [&>div]:py-3.5 [&_dd]:text-right [&_dd]:text-[0.86rem] [&_dd]:text-muted-foreground [&_dt]:font-heading [&_dt]:text-[1.08rem] [&_dt]:font-medium">
              <div>
                <dt>Format</dt>
                <dd>Peer-reviewed sessions, invited talks, industry forums</dd>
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
          </Reveal>

          <Reveal className="mt-14">
            <RuleHead>Organisers and partners</RuleHead>
            <ul className="grid grid-cols-3 gap-3 max-[760px]:grid-cols-1">
              {partnerList
                .filter((p) => p.type !== "Industry partner")
                .map((p) => ({
                  name: partnerHeadings[p.type] ?? p.type,
                  src: media(p.logo, "partners"),
                  alt: p.name,
                  text: p.type === "Organiser" ? conference.organisers : p.name,
                }))
                .map((p) => (
                <li key={p.name + p.alt}>
                  <Card className={cn(card, "lift gap-4 pt-5 pb-7 [--card-spacing:--spacing(6)]")}>
                    <CardHeader>
                      <CardDescription className={label}>{p.name}</CardDescription>
                    </CardHeader>
                    <CardContent className="grid place-items-center">
                      <img src={p.src} alt={p.alt} height={60} className="h-[60px] w-auto" />
                      {p.text ? <p className="mt-4 text-center text-[0.84rem] leading-snug text-muted-foreground">
                          {p.text}
                        </p> : null}
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-12">
            <RuleHead>Industry partners</RuleHead>
            <ul className="grid grid-cols-4 gap-3 max-[760px]:grid-cols-2">
              {industryPartners.map((p) => (
                <li key={p.name}>
                  <Card className={cn(card, "lift grid h-[112px] place-items-center py-0")}>
                    <CardContent className="flex w-full items-center justify-center">
                      <img src={p.logo} alt={p.name} loading="lazy" className="h-auto max-h-[52px] w-auto max-w-[min(190px,100%)] object-contain" />
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {featuredPhotos.length > 0 ? <Featured photos={featuredPhotos} src={photoSrc} /> : null}

      <section className="band bg-paper">
        <Reveal className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h2 className={title.h2}>Conference leadership</h2>
            <Link className={more} href="/committee/">
              Full organising committee <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-4 gap-3 max-[1000px]:grid-cols-2 max-[560px]:grid-cols-1">
            {leaders.map((p) => (
              <Card key={p.name} className={cn(card, "lift py-5 text-base [--card-spacing:--spacing(5)]")}>
                <CardContent>
                  <ul>
                    <Portrait person={p} detail={p.detail} />
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="band bg-deep text-white" aria-labelledby="dates-h">
        <Reveal className="wrap">
          <h2 id="dates-h" className={cn(title.h2, "mb-8")}>
            Key dates
          </h2>
          <KeyDates />
          <Link
            href="/important-dates/"
            className="mt-8 inline-flex items-center gap-2 border-b-2 border-amber pb-0.5 text-[0.875rem] text-white no-underline transition-colors hover:border-gold hover:text-gold [&_svg]:size-3.5 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-1"
          >
            View all dates <ArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
            <h2 className={title.h2}>Research tracks</h2>
            <p className="max-w-[30em] text-[0.86rem] text-muted-foreground">
              Read more about the tracks and how to submit in the{" "}
              <Link href="/call-for-papers/">Call for Papers</Link>.
            </p>
          </div>
          <ol className="grid grid-cols-4 gap-3 max-[1000px]:grid-cols-2 max-[520px]:grid-cols-1">
            {tracks.map((t, i) => (
              <li key={t} className="flex">
                <Reveal delay={(i % 4) * 0.08} from="zoom" className="flex w-full">
                <Card className={cn(card, "w-full gap-4 py-[clamp(20px,2.2vw,28px)] text-base lift [--card-spacing:clamp(20px,2.2vw,28px)] hover:border-primary/40 hover:bg-accent/50 [&_[aria-hidden]]:transition-colors [&_[aria-hidden]]:duration-300 hover:[&_[aria-hidden]]:text-amber")}>
                  <CardHeader className="gap-4">
                    <span className="font-heading text-[2.75rem] leading-none tracking-[-0.02em] text-[#b9cceb]" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="sr-only">Track {i + 1}</span>
                  </CardHeader>
                  <CardContent>
                    <p className="font-heading text-[1.15rem] leading-snug font-medium text-balance">{t}</p>
                  </CardContent>
                </Card>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band bg-paper">
        <Reveal className="wrap grid grid-cols-3 gap-4 max-[1000px]:grid-cols-1">
          <Panel heading="Submit your research"
            actions={
              <>
              <Link className={btn.dark} href="/call-for-papers/">
                Call for Papers <ArrowRight aria-hidden="true" />
              </Link>
            </>
            }
          >
            <p className="mt-3 text-[0.92rem] text-muted-foreground">
              Original, unpublished and high-quality research contributions in intelligent computing are invited.
            </p>
            <ul className={checks}>
              <li><Check aria-hidden="true" /> Full papers due {dateOf("submission")?.date}</li>
              <li><Check aria-hidden="true" /> Official IEEE conference template</li>
              <li><Check aria-hidden="true" /> Peer-reviewed technical sessions</li>
            </ul>
          </Panel>
          <Panel heading="CHRIST (Deemed to be University), Bengaluru"
            actions={
              <>
              <Link className={more} href="/venue/">
                Venue and travel <ArrowRight aria-hidden="true" />
              </Link>
              <a className={more} href={conference.directions} target="_blank" rel="noopener">
                <Navigation aria-hidden="true" /> Open directions
              </a>
            </>
            }
          >
            <p className="mt-3 text-[0.92rem] text-muted-foreground">
              Established in 1969 and administered by the Carmelites of Mary Immaculate (CMI). Bengaluru is served by
              Kempegowda International Airport (BLR) and by rail and inter-city bus.
            </p>
            <address className="mt-4 flex gap-2.5 text-[0.92rem] not-italic">
              <MapPin className="mt-1 size-3.5 shrink-0 text-amber" aria-hidden="true" />
              Dharmaram College Post, Hosur Road, Bengaluru – 560029, Karnataka, India
            </address>
          </Panel>
          <Panel heading="Partner with ICONICA 2027"
            actions={
              <>
              <Link className={more} href="/sponsors/">
                Sponsorship categories <ArrowRight aria-hidden="true" />
              </Link>
            </>
            }
          >
            <p className="mt-3 text-[0.92rem] text-muted-foreground">
              Companies, technology providers, research organisations, publishers and public-sector institutions are
              invited to explore sponsorship and partnership opportunities.
            </p>
          </Panel>
        </Reveal>
      </section>

      <section className="band border-b border-white/10 bg-deep text-center text-white">
        <Reveal className="wrap">
          <h2 className={title.h2}>Take part in ICONICA 2027</h2>
          <p className="mt-4 text-white/75">Full papers are accepted until {dateOf("submission")?.date}.</p>
          <div className={cn(s.btns, "mt-8 justify-center")}>
            <Link className={btn.primary} href="/call-for-papers/">
              Submit Paper <ArrowRight aria-hidden="true" />
            </Link>
            <Link className={btn.light} href="/registration/">
              Registration and fee
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

/**
 * Photos marked "Featured on home page" in the sheet's Gallery tab, in sheet order: the first large, up
 * to four more beside it. Each opens the full ICONICA 2026 gallery.
 */
function Featured({ photos, src }: { photos: Photo[]; src: (p: Photo, size: "thumb" | "large") => string }) {
  const shown = photos.slice(0, 5);
  const mosaic = shown.length === 5;
  return (
    <section className="band bg-deep text-white" aria-labelledby="featured-h">
      <div className="wrap">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div>
            <p className="text-[0.72rem] font-medium tracking-[0.18em] text-amber uppercase">Previous edition</p>
            <h2 id="featured-h" className={cn(title.h2, "mt-2 text-white")}>
              ICONICA 2026 in pictures
            </h2>
          </div>
          <Link className={cn(more, "text-white hover:border-white hover:text-amber")} href="/iconica-2026/">
            See the full gallery <ArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <ul
            className={cn(
              "grid gap-3",
              mosaic
                ? "grid-cols-4 grid-rows-[repeat(2,clamp(150px,17vw,240px))] max-[760px]:grid-cols-2 max-[760px]:grid-rows-none max-[760px]:auto-rows-[150px]"
                : shown.length === 1
                  ? "grid-cols-1"
                  : shown.length === 2
                    ? "grid-cols-2"
                    : shown.length === 3
                      ? "grid-cols-2 min-[901px]:grid-cols-3"
                      : "grid-cols-2 min-[901px]:grid-cols-4",
            )}
          >
            {shown.map((p, i) => (
              <li
                key={p.name}
                className={cn(
                  "group relative overflow-hidden rounded-xl bg-white/5",
                  mosaic && i === 0 && "col-span-2 row-span-2 max-[760px]:row-span-2",
                  !mosaic && (shown.length === 1 ? "aspect-[16/9]" : "aspect-[4/3]"),
                )}
              >
                <Link href="/iconica-2026/" className="block size-full" aria-label={`${p.alt}. Open the ICONICA 2026 gallery`}>
                  <img
                    src={src(p, mosaic && i === 0 ? "large" : "thumb")}
                    alt={p.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(8,19,48,0.85),transparent)] px-4 pt-10 pb-3 text-[0.8rem] leading-snug opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {p.alt}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
