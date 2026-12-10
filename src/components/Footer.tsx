import { ArrowUp, Mail, MapPin, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { conference } from "@/content/site";

const conferenceLinks = [
  ["About ICONICA 2027", "/about/"],
  ["Call for Papers", "/call-for-papers/"],
  ["Guidelines for Submission", "/submission-guidelines/"],
  ["Important Dates", "/important-dates/"],
  ["Registration and Fee", "/registration/"],
  ["Activities at a Glance", "/programme/"],
];
const moreLinks = [
  ["Organising Committee", "/committee/"],
  ["Venue and Travel", "/venue/"],
  ["Call for Sponsors", "/sponsors/"],
  ["About IEEE", "/ieee/"],
  ["IEEE CIS", "/ieee-cis/"],
];
const contacts = [
  ["Dr Rajesh Kanna R", "+91 82489 76915", "+918248976915"],
  ["Dr Helen", "+91 98456 91317", "+919845691317"],
  ["Dr Naived Eapen", "+91 79022 72267", "+917902272267"],
];
const linkedIn = "https://www.linkedin.com/company/centre-for-artificial-intelligence-cai-christ-deemed-to-be-university";

/** A column heading: small capitals with a short gold rule beneath. */
function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 text-[0.7rem] font-bold tracking-[0.16em] text-white uppercase after:mt-2.5 after:block after:h-0.5 after:w-6 after:bg-gold">
      {children}
    </h2>
  );
}

const linkList = "grid gap-2.5 [&_a]:transition-colors";

/** The LinkedIn mark, drawn inline (the icon set carries no brand marks). */
function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-deep text-[0.875rem] leading-[1.65] text-white/65 print:hidden [&_a]:no-underline">
      {/* A faint gold glow at the top edge, for depth. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(217,180,74,0.6),transparent)]"
        aria-hidden="true"
      />

      {/* Lead: the conference, its dates and place, and the organisers' LinkedIn. */}
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-7 border-b border-white/10 py-[clamp(40px,4.5vw,60px)]">
        <div>
          <p className="font-heading text-[clamp(1.9rem,3.4vw,2.6rem)] leading-none tracking-[0.04em] text-white">
            ICONICA <span className="text-gold">2027</span>
          </p>
          <p className="mt-3 max-w-[34em] text-white/70">
            {conference.edition} {conference.title}
          </p>
          <p className="mt-1.5 font-mono text-[0.72rem] tracking-[0.1em] text-gold/90 uppercase">
            {conference.dates} · {conference.city}
          </p>
        </div>
        <a
          href={linkedIn}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2.5 rounded-lg border border-white/15 px-3.5 py-2 text-[0.8rem] font-medium text-white/85 transition-colors hover:border-gold/60 hover:text-gold"
        >
          <LinkedInMark />
          Follow the Centre for AI
          <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
        </a>
      </div>

      <div className="wrap grid grid-cols-[1.5fr_1fr_1fr_1.45fr] gap-x-[clamp(28px,4vw,56px)] gap-y-12 py-[clamp(44px,5vw,64px)] max-[1000px]:grid-cols-2 max-sm:grid-cols-1">
        {/* The organisers. */}
        <div>
          <Heading>Organised by</Heading>
          <div className="flex items-center gap-5">
            <img src="/images/christ-logo-white.png" alt="CHRIST (Deemed to be University)" width={151} height={48} className="h-11 w-auto" />
            <span className="h-9 w-px bg-white/15" aria-hidden="true" />
            <img src="/images/ieee-logo-white.png" alt="IEEE" width={75} height={42} className="h-9 w-auto" />
          </div>
          <p className="mt-5 max-w-[24em]">
            {conference.organisers}, CHRIST (Deemed to be University), Bengaluru.
          </p>
        </div>

        <nav aria-label="Conference">
          <Heading>Conference</Heading>
          <ul className={linkList}>
            {conferenceLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-white/75 hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="More">
          <Heading>More</Heading>
          <ul className={linkList}>
            {moreLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-white/75 hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={conference.proceedings2026} target="_blank" rel="noopener" className="text-white/75 hover:text-gold">
                ICONICA 2026 Proceedings
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <Heading>Contact</Heading>
          <ul className="grid gap-4 [&>li]:flex [&>li]:gap-3 [&>li>svg]:mt-[3px] [&>li>svg]:size-4 [&>li>svg]:shrink-0 [&>li>svg]:text-gold">
            <li>
              <Mail aria-hidden="true" />
              <a href={`mailto:${conference.email}`} className="font-medium text-white hover:text-gold">
                {conference.email}
              </a>
            </li>
            <li>
              <Phone aria-hidden="true" />
              <dl className="grid gap-1.5">
                {contacts.map(([name, shown, tel]) => (
                  <div key={tel} className="flex flex-wrap gap-x-2">
                    <dt className="text-white/55">{name}</dt>
                    <dd>
                      <a href={`tel:${tel}`} className="text-white/90 tabular-nums hover:text-gold">
                        {shown}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
            <li>
              <MapPin aria-hidden="true" />
              <div>
                <address className="not-italic">
                  CHRIST (Deemed to be University), Dharmaram College Post, Hosur Road, Bengaluru 560029, Karnataka, India
                </address>
                <a
                  href={conference.directions}
                  target="_blank"
                  rel="noopener"
                  className="mt-2 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-gold hover:text-white [&_svg]:size-3.5"
                >
                  <Navigation aria-hidden="true" /> Get directions
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Partners, as a single labelled line. */}
      <div className="wrap">
        <dl className="grid grid-cols-3 gap-x-10 gap-y-4 border-t border-white/10 py-7 text-[0.8rem] max-[900px]:grid-cols-1 [&_dt]:mb-1 [&_dt]:font-mono [&_dt]:text-[0.66rem] [&_dt]:tracking-[0.12em] [&_dt]:text-white/40 [&_dt]:uppercase">
          <div>
            <dt>Technical co-sponsors</dt>
            <dd>IEEE Bangalore Section · IEEE Computational Intelligence Society</dd>
          </div>
          <div>
            <dt>Academic partner</dt>
            <dd>{conference.academicPartner}</dd>
          </div>
          <div>
            <dt>Industry partners</dt>
            <dd>{conference.industryPartners.join(" · ")}</dd>
          </div>
        </dl>
      </div>

      <div className="border-t border-white/10 bg-black/15">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-[0.78rem] text-white/50">
          <p>© 2027 ICONICA · CHRIST (Deemed to be University), Bengaluru</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <p>
              Designed and developed by{" "}
              <a
                href="https://adarshg.dev"
                target="_blank"
                rel="noopener"
                className="font-semibold text-white/85 underline! decoration-gold decoration-1 underline-offset-4 transition-colors hover:text-gold"
              >
                Adarsh Gupta
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
            <a href="#top" className="group inline-flex items-center gap-1.5 font-semibold text-white/85 transition-colors hover:text-gold">
              Back to top <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
