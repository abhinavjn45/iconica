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
            ICONICA 2027 brings together researchers and practitioners to explore emerging technologies and the future
            of intelligent computing.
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
          <h2>Useful Links</h2>
          <ul>
            <li><a href="https://www.ieee.org/" target="_blank" rel="noopener">IEEE</a></li>
            <li><a href="https://ieeebangalore.org/" target="_blank" rel="noopener">IEEE Bangalore Section</a></li>
            <li><a href="https://cis.ieee.org/" target="_blank" rel="noopener">IEEE Computational Intelligence Society</a></li>
            <li><a href="https://christuniversity.in/" target="_blank" rel="noopener">CHRIST University</a></li>
            <li><a href={conference.proceedings2026} target="_blank" rel="noopener">ICONICA 2026 Proceedings</a></li>
          </ul>
        </div>

        <div>
          <h2>University Contact</h2>
          <address>
            Dharmaram College Post, Hosur Road,
            <br />
            Bengaluru – 560029, Karnataka, India
          </address>
          <ul>
            <li>Tel: <a href="tel:+918040129100">+91 80 4012 9100</a></li>
            <li>Email: <a href="mailto:mail@christuniversity.in">mail@christuniversity.in</a></li>
            <li>Web: <a href="https://www.christuniversity.in" target="_blank" rel="noopener">christuniversity.in</a></li>
          </ul>
        </div>

        <div>
          <h2>Conference Help</h2>
          <ul>
            <li><a href={`mailto:${conference.email}`}>{conference.email}</a></li>
            <li>Dr Helen: <a href="tel:+919845691317">+91 98456 91317</a></li>
            <li>Dr Naived Eapen: <a href="tel:+917902272267">+91 79022 72267</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-rule" />
      <div className="wrap footer-base">
        <p>
          <strong>Vision:</strong> Excellence and Service. <strong>Mission:</strong> CHRIST is a nurturing ground for an
          individual’s holistic development to make effective contribution to the society in a dynamic environment.
        </p>
        <p>
          © 2027 ICONICA. Designed and developed by the Centre for Artificial Intelligence, CHRIST (Deemed to be
          University).
        </p>
      </div>
    </footer>
  );
}
