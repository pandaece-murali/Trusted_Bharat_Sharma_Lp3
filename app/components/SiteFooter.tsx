import Link from "next/link";

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link aria-label="KENVORACAPITAL home" className="brand" href="/">
                <svg className="brand-mark" aria-hidden="true">
                  <use href="#kenvora-mark" />
                </svg>
                <span className="brand-name">
                  <span className="gold-text">KENVORACAPITAL</span>
                  <small>GOLD VIP 2.0</small>
                </span>
              </Link>
              <p>
                An exclusive trading education and community platform by
                KENVORACAPITAL — market education, analysis, risk management and
                real-time community support.
              </p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul className="footer-links">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/#benefits">VIP Benefits</Link>
                </li>
                <li>
                  <Link href="/join">How to Join</Link>
                </li>
                <li>
                  <Link href="/join#brokers">Partner Brokers</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul className="footer-links">
                <li>
                  <a
                    className="tg-link wa-link"
                    href="https://api.whatsapp.com/send/?phone=9185747%2016196"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className="tg-ico" aria-hidden="true">
                      <use href="#i-wa" />
                    </svg>
                    WhatsApp Support: +91 85747 16196
                  </a>
                </li>
                <li>
                  <a
                    className="tg-link"
                    href="https://t.me/LearningWithPranjal"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className="tg-ico" aria-hidden="true">
                      <use href="#i-tg" />
                    </svg>
                    Free Telegram Community
                  </a>
                </li>
                <li>
                  <Link href="/join#step-3">Verify Your Account</Link>
                </li>
                <li>
                  <Link href="/join#step-2">Funding Guidelines</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="disclaimer" role="note" aria-label="Risk disclaimer">
            <h4>Risk Disclaimer</h4>
            <p>
              Trading forex, commodities, and derivatives involves substantial
              risk and may result in financial loss. GOLD VIP 2.0 provides
              educational content, market analysis, and trading-related
              community support. No profits or trading results are guaranteed.
              Broker availability, restrictions, and trading costs vary by
              location. Please verify broker eligibility and applicable local
              regulations before registering.
            </p>
            <p>
              No separate VIP membership fee is charged, but brokers may charge
              spreads, commissions, or other trading-related fees. Referral or
              partner links may generate compensation for the community
              operator.
            </p>
          </div>

          <div className="footer-bottom">
            <span>
              © <span>2026</span> GOLD VIP 2.0 by KENVORACAPITAL. All rights
              reserved.
            </span>
            <span>Education · Analysis · Risk Management · Community</span>
          </div>
        </div>
      </footer>

      <a
        className="tg-float wa-float"
        href="https://api.whatsapp.com/send/?phone=9185747%2016196"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with official WhatsApp Support (+91 85747 16196)"
      >
        <svg aria-hidden="true">
          <use href="#i-wa" />
        </svg>
        <span className="tg-tip">WhatsApp Support</span>
      </a>
    </>
  );
}
