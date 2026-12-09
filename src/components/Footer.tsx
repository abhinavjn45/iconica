import Link from "next/link";
import { conference } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <div className="footer-logos">
            <img src="/images/christ-logo-white.png" alt="CHRIST (Deemed to be University)" width={151} height={48} />
            <img src="/images/ieee-logo-white.png" alt="IEEE" width={86} height={48} />
          </div>
          <p>
            ICONICA 2027 is organised by the Centre for Artificial Intelligence and the Department of Computer Science,
            CHRIST (Deemed to be University), Bengaluru.
          </p>
          <p>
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
          <address>
            CHRIST (Deemed to be University)
            <br />
            Dharmaram College Post, Hosur Road,
            <br />
            Bengaluru – 560029, Karnataka, India
          </address>
        </div>
      </div>

      <div className="wrap footer-base">
        <p>© 2027 ICONICA. Centre for Artificial Intelligence, CHRIST (Deemed to be University).</p>
        <p>Excellence and Service</p>
      </div>
    </footer>
  );
}
