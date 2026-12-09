import { ArrowUp, ArrowUpRight, CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { conference } from "@/content/site";

const heading = "mb-4 text-[0.72rem] font-bold tracking-[0.16em] text-white uppercase";
const explore = [
  ["About", "/about/"],
  ["Call for Papers", "/call-for-papers/"],
  ["Important Dates", "/important-dates/"],
  ["Guidelines for Submission", "/submission-guidelines/"],
  ["Registration and Fee", "/registration/"],
  ["Organising Committee", "/committee/"],
  ["Activities at a Glance", "/programme/"],
  ["Venue and Travel", "/venue/"],
  ["Call for Sponsors", "/sponsors/"],
  ["About IEEE", "/ieee/"],
];
const contacts = [
  ["Dr Rajesh Kanna R", "+91 82489 76915", "+918248976915"],
  ["Dr Helen", "+91 98456 91317", "+919845691317"],
  ["Dr Naived Eapen", "+91 79022 72267", "+917902272267"],
];

export default function Footer() {
  return (
    <footer className="bg-[linear-gradient(180deg,#081330,#0c1c3d_55%,#081330)] text-[0.875rem] leading-[1.6] text-white/70 print:hidden [&_a]:text-white/85 [&_a]:no-underline [&_a:hover]:text-gold">
      <div className="wrap grid grid-cols-[1.3fr_1.6fr_1.4fr] gap-x-16 gap-y-10 py-[clamp(48px,5vw,72px)] max-[900px]:grid-cols-2 max-sm:grid-cols-1">
        <div>
          <h2 className={heading}>Organised by</h2>
          <div className="flex items-center gap-5">
            <img src="/images/christ-logo-white.png" alt="CHRIST (Deemed to be University)" width={151} height={48} className="h-12 w-auto" />
            <img src="/images/ieee-logo-white.png" alt="IEEE" width={75} height={42} className="h-[42px] w-auto" />
          </div>
          <p className="mt-5 max-w-[26em]">
            {conference.organisers}, CHRIST (Deemed to be University).
            Technically co-sponsored by IEEE Bangalore Section and IEEE Computational Intelligence Society. Academic
            partner: {conference.academicPartner}. Industry partners:{" "}
            {conference.industryPartners.join(", ")}.
          </p>
          <p className="mt-3">
            <a
              href="https://www.linkedin.com/company/centre-for-artificial-intelligence-cai-christ-deemed-to-be-university"
              target="_blank"
              rel="noopener"
            >
              Centre for Artificial Intelligence on LinkedIn
            </a>
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className={heading}>Explore</h2>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5">
            {explore.map(([label, href]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
            <li>
              <a href={conference.proceedings2026} target="_blank" rel="noopener">
                ICONICA 2026 Proceedings
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Contact</h2>
          <ul className="grid gap-3 [&_li]:flex [&_li]:gap-3 [&_svg]:mt-[3px] [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-gold">
            <li>
              <MapPin aria-hidden="true" />
              <address className="not-italic">
                CHRIST (Deemed to be University), Dharmaram College Post, Hosur Road, Bengaluru – 560029, Karnataka,
                India
              </address>
            </li>
            <li>
              <CalendarDays aria-hidden="true" />
              {conference.dates}
            </li>
            <li>
              <Mail aria-hidden="true" />
              <a href={`mailto:${conference.email}`}>{conference.email}</a>
            </li>
            {contacts.map(([name, shown, tel]) => (
              <li key={tel}>
                <Phone aria-hidden="true" />
                <span>
                  {name}: <a href={`tel:${tel}`}>{shown}</a>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-[0.75rem] text-white/55">
          <p>© 2027 ICONICA. {conference.organisers}, CHRIST (Deemed to be University).</p>
          <p>
            Designed and developed by{" "}
            <a href="https://adarshg.dev" target="_blank" rel="noopener" className="inline-flex items-center gap-0.5 font-semibold underline! decoration-gold decoration-1 underline-offset-4 transition-colors">
              Adarsh Gupta
              <ArrowUpRight className="size-3.5 text-gold" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 font-semibold">
            Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
