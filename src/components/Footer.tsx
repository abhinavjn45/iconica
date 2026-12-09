import Link from "next/link";
import { conference } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-deep pt-[clamp(44px,5vw,68px)] text-[0.93rem] leading-[1.6] text-mist print:hidden [&_a]:text-white [&_a]:no-underline [&_a:hover]:underline [&_h2]:mb-3.5 [&_h2]:font-mono [&_h2]:text-[0.7rem] [&_h2]:font-medium [&_h2]:tracking-[0.09em] [&_h2]:text-gold [&_h2]:uppercase [&_li]:mb-[7px]">
      <div className="wrap grid grid-cols-[1.5fr_1fr_1.2fr_1.2fr] gap-x-12 gap-y-9 max-[860px]:grid-cols-2 max-sm:grid-cols-1">
        <div>
          <div className="mb-5 flex items-center gap-[22px] [&_img]:h-[46px] [&_img]:w-auto">
            <img src="/images/christ-logo-white.png" alt="CHRIST (Deemed to be University)" width={151} height={48} />
            <img src="/images/ieee-logo-white.png" alt="IEEE" width={86} height={48} />
          </div>
          <p>
            ICONICA 2027 is organised by the Centre for Artificial Intelligence and the Department of Computer Science,
            CHRIST (Deemed to be University), Bengaluru.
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

        <div>
          <h2>Conference</h2>
          <ul>
            <li><Link href="/about/">About ICONICA 2027</Link></li>
            <li><Link href="/call-for-papers/">Call for Papers</Link></li>
            <li><Link href="/important-dates/">Important Dates</Link></li>
            <li><Link href="/registration/">Registration and Fee</Link></li>
            <li><Link href="/committee/">Organising Committee</Link></li>
            <li><Link href="/sponsors/">Call for Sponsors</Link></li>
          </ul>
        </div>

        <div>
          <h2>Related</h2>
          <ul>
            <li><a href="https://www.ieee.org/" target="_blank" rel="noopener">IEEE</a></li>
            <li><a href="https://ieeebangalore.org/" target="_blank" rel="noopener">IEEE Bangalore Section</a></li>
            <li><a href="https://cis.ieee.org/" target="_blank" rel="noopener">IEEE Computational Intelligence Society</a></li>
            <li><a href="https://christuniversity.in/" target="_blank" rel="noopener">CHRIST University</a></li>
            <li><a href={conference.proceedings2026} target="_blank" rel="noopener">ICONICA 2026 Proceedings</a></li>
          </ul>
        </div>

        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${conference.email}`}>{conference.email}</a></li>
            <li>Dr Helen: <a href="tel:+919845691317">+91 98456 91317</a></li>
            <li>Dr Naived Eapen: <a href="tel:+917902272267">+91 79022 72267</a></li>
          </ul>
          <address className="mt-3 not-italic">
            CHRIST (Deemed to be University)
            <br />
            Dharmaram College Post, Hosur Road,
            <br />
            Bengaluru – 560029, Karnataka, India
          </address>
        </div>
      </div>

      <div className="wrap">
        <div className="mt-11 flex flex-wrap justify-between gap-x-6 gap-y-1.5 border-t border-white/15 pt-[18px] pb-[22px] font-mono text-[0.68rem] tracking-[0.06em] text-[#8f9cb6] uppercase">
        <p>© 2027 ICONICA. Centre for Artificial Intelligence, CHRIST (Deemed to be University).</p>
        <p>Excellence and Service</p>
        </div>
      </div>
    </footer>
  );
}
