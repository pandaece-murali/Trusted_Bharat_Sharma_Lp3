import type { CSSProperties } from "react";
import Link from "next/link";
import { SvgSprites } from "./components/SvgSprites";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { CanvasScene } from "./components/CanvasScene";
import { PageEffects } from "./components/PageEffects";

const BENEFITS = [
  {
    num: "01",
    delay: 0,
    emoji: "💸",
    title: "Daily Market Analysis & Trade Setups",
    desc: "Start every session prepared with structured analysis of key levels, trends and potential setups across major markets.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M9 5v4" />
        <rect x="7" y="9" width="4" height="6" rx="1" />
        <path d="M9 15v2" />
        <path d="M17 3v2" />
        <rect x="15" y="5" width="4" height="8" rx="1" />
        <path d="M17 13v3" />
        <path d="M3 21h18" />
      </svg>
    ),
  },
  {
    num: "02",
    delay: 1,
    emoji: "📈",
    title: "Live Market Updates",
    desc: "Timely updates on price action, news-driven volatility and important economic events as they unfold.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    num: "03",
    delay: 2,
    emoji: "🔐",
    title: "Private Trading Strategies",
    desc: "Learn the frameworks, entry logic and trade-management rules shared exclusively with VIP members.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        <circle cx="12" cy="16" r="1.4" />
      </svg>
    ),
  },
  {
    num: "04",
    delay: 0,
    emoji: "🎓",
    title: "Private Course Lectures",
    desc: "Step-by-step lectures that take you from market fundamentals to advanced technical concepts at your own pace.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M22 10 12 5 2 10l10 5 10-5Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
        <path d="M22 10v6" />
      </svg>
    ),
  },
  {
    num: "05",
    delay: 1,
    emoji: "📚",
    title: "Exclusive Forex Learning Videos",
    desc: "A private library of forex education videos covering chart reading, market structure and practical examples.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="2" y="5" width="20" height="14" rx="3" />
        <path d="m10 9 5 3-5 3V9Z" />
      </svg>
    ),
  },
  {
    num: "06",
    delay: 2,
    emoji: "💬",
    title: "Weekly Doubt Clearing Sessions",
    desc: "Bring your questions every week and get clear, practical answers so no concept stays confusing for long.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.4-5.7A8.5 8.5 0 1 1 21 12Z" />
        <path d="M9.6 9.5a2.5 2.5 0 0 1 4.8.9c0 1.6-2.4 2.1-2.4 3.4" />
        <path d="M12 16.5h.01" />
      </svg>
    ),
  },
  {
    num: "07",
    delay: 0,
    emoji: "⚡",
    title: "Real-Time Trading Support",
    desc: "Get help when it matters — community guidance during market hours on setups, platforms and execution.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
      </svg>
    ),
  },
  {
    num: "08",
    delay: 1,
    emoji: "🛡️",
    title: "Risk Management Guidance",
    desc: "Learn position sizing, stop-loss placement and capital-protection rules that put long-term survival first.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10Z" />
        <path d="m8.5 12 2.5 2.5 4.5-5" />
      </svg>
    ),
  },
  {
    num: "09",
    delay: 2,
    emoji: "🧠",
    title: "Trading Psychology & Mindset Development",
    desc: "Build patience, discipline and emotional control — the mental edge behind consistent decision-making.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    num: "10",
    delay: 0,
    emoji: "👑",
    title: "Direct Interaction with KENVORACAPITAL",
    desc: "Learn directly from KENVORACAPITAL through community sessions, discussions and members-only interactions.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M3 18 2 7l5 4 5-7 5 7 5-4-1 11H3Z" />
        <path d="M3 21h18" />
      </svg>
    ),
  },
  {
    num: "11",
    delay: 1,
    emoji: "🎁",
    title: "Priority Access to Giveaways",
    desc: "VIP members are first in line for community giveaways, special events and exclusive announcements.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="3" y="8" width="18" height="4" rx="1" />
        <path d="M12 8v13" />
        <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
        <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
      </svg>
    ),
  },
  {
    num: "12",
    delay: 2,
    emoji: "🌍",
    title: "Community of Active Forex Traders",
    desc: "Connect with like-minded traders, share perspectives and grow inside a focused, supportive environment.",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10Z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SvgSprites />
      <PageEffects />
      <SiteHeader activePage="home" />

      <main id="main">
        {/* ============ HERO ============ */}
        <section className="hero" aria-labelledby="hero-title">
          <CanvasScene scene="hero" className="hero-canvas" />
          <div className="container hero-inner">
            <svg
              className="hero-crown enter"
              style={{ "--d": 0 } as CSSProperties}
              viewBox="0 0 64 56"
              aria-hidden="true"
            >
              <use href="#crown" />
            </svg>
            <div
              className="hero-badge enter"
              style={{ "--d": 1 } as CSSProperties}
            >
              <span className="dot" aria-hidden="true"></span>👑 GOLD VIP 2.0 · By
              KENVORACAPITAL
            </div>
            <h1
              id="hero-title"
              className="enter"
              style={{ "--d": 2 } as CSSProperties}
            >
              <span className="line gold-text">GOLD VIP 2.0</span>
              <span className="sub-line">— LIFETIME VIP ACCESS —</span>
            </h1>
            <p
              className="hero-lead enter"
              style={{ "--d": 3 } as CSSProperties}
            >
              Join our exclusive trading community and learn with KENVORACAPITAL.
              Get premium market education, trading insights, exclusive
              strategies, and real-time community support.
            </p>
            <div
              className="hero-cta enter"
              style={{ "--d": 4 } as CSSProperties}
            >
              <Link className="btn btn-gold btn-xl btn-pulse" href="/join">
                👑 JOIN GOLD VIP 2.0 NOW
              </Link>
              <p className="hero-note">
                LIFETIME ACCESS <span aria-hidden="true">|</span> NO SEPARATE
                MEMBERSHIP FEE
              </p>
              <div className="hero-secondary">
                <a className="btn btn-outline" href="#benefits">
                  Explore Benefits
                </a>
              </div>
            </div>
          </div>
          <a
            className="scroll-cue"
            href="#pillars"
            aria-label="Scroll to content"
          ></a>
        </section>

        {/* ============ PILLARS ============ */}
        <section
          id="pillars"
          className="container"
          aria-label="What GOLD VIP 2.0 offers"
        >
          <div className="pillars reveal">
            <div className="pillar">
              <strong>Lifetime Access</strong>
              <span>One-time eligibility, permanent membership</span>
            </div>
            <div className="pillar">
              <strong>Education First</strong>
              <span>Structured lectures &amp; learning videos</span>
            </div>
            <div className="pillar">
              <strong>Risk-Aware</strong>
              <span>Discipline, sizing &amp; capital protection</span>
            </div>
            <div className="pillar">
              <strong>Live Community</strong>
              <span>Real-time support from active traders</span>
            </div>
          </div>
        </section>

        {/* ============ BENEFITS ============ */}
        <section
          id="benefits"
          className="section"
          aria-labelledby="benefits-title"
        >
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Members Only</span>
              <h2 id="benefits-title">
                👑 <span className="gold-text">EXCLUSIVE GOLD VIP 2.0 BENEFITS</span>
              </h2>
              <p>
                Everything you need to sharpen your market understanding —
                curated education, live insight and a disciplined community, all
                in one private space.
              </p>
            </div>

            <div className="benefits-grid">
              {BENEFITS.map((b) => (
                <article
                  key={b.num}
                  className="card benefit reveal"
                  style={{ "--d": b.delay } as CSSProperties}
                >
                  <span className="num" aria-hidden="true">
                    {b.num}
                  </span>
                  <div className="icon-badge" aria-hidden="true">
                    {b.icon}
                  </div>
                  <h3>
                    <span className="emoji" aria-hidden="true">
                      {b.emoji}
                    </span>
                    {b.title}
                  </h3>
                  <p>{b.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ FREE TELEGRAM COMMUNITY ============ */}
        <section
          id="free-telegram"
          className="section ftc"
          aria-labelledby="ftc-title"
        >
          <div className="container">
            <div className="section-head">
              <span className="eyebrow ftc-eyebrow">Learning With KENVORACAPITAL</span>
              <h2 id="ftc-title">
                JOIN OUR <span className="ftc-accent">FREE TELEGRAM</span>{" "}
                COMMUNITY
              </h2>
            </div>

            <div className="ftc-shell">
              <div className="ftc-copy">
                <span className="ftc-badge">100% FREE COMMUNITY</span>
                <h3 className="ftc-headline">
                  Start Your Trading Learning Journey{" "}
                  <span className="ftc-dash">—</span>{" "}
                  <span className="gold-text">For FREE</span>
                </h3>
                <p className="ftc-desc">
                  Join our official free Telegram community for trading
                  education, market insights, educational chart analysis,
                  important market updates, and learning resources. Stay
                  connected with KENVORACAPITAL and grow your trading knowledge.
                </p>
                <ul className="ftc-points">
                  <li>
                    <span className="ftc-point-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                        <path d="M6 12v5c3 2 9 2 12 0v-5" />
                      </svg>
                    </span>
                    <span>
                      <strong>Free Trading Education</strong>
                      <small>Concepts explained step by step</small>
                    </span>
                  </li>
                  <li>
                    <span className="ftc-point-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M3 3v18h18" />
                        <path d="m7 15 4-4 3 3 5-6" />
                      </svg>
                    </span>
                    <span>
                      <strong>Educational Chart Analysis</strong>
                      <small>Learn how to read the market</small>
                    </span>
                  </li>
                  <li>
                    <span className="ftc-point-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                      </svg>
                    </span>
                    <span>
                      <strong>Important Market Updates</strong>
                      <small>Stay informed on key events</small>
                    </span>
                  </li>
                </ul>
                <a
                  className="btn btn-lg ftc-cta"
                  href="https://t.me/LearningWithPranjal"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="ftc-cta-ico" aria-hidden="true">
                    <svg>
                      <use href="#i-tg" />
                    </svg>
                  </span>
                  JOIN FREE TELEGRAM NOW{" "}
                  <span className="sr-only">(opens Telegram in a new tab)</span>
                </a>
                <p className="ftc-note">
                  Free to join · Educational content only · Separate from the
                  GOLD VIP 2.0 joining process
                </p>
              </div>

              <div className="ftc-card-wrap">
                <article className="ftc-card" aria-labelledby="ftc-card-title">
                  <div className="ftc-card-head">
                    <span className="ftc-avatar" aria-hidden="true">
                      <svg>
                        <use href="#i-tg" />
                      </svg>
                    </span>
                    <div className="ftc-card-id">
                      <h3 id="ftc-card-title">Learning With KENVORACAPITAL</h3>
                      <p>Official Free Trading Learning Community</p>
                    </div>
                  </div>
                  <div className="ftc-card-meta">
                    <span className="ftc-handle">t.me/LearningWithPranjal</span>
                    <span className="ftc-free-tag">FREE</span>
                  </div>
                  <ul className="ftc-preview">
                    <li>
                      <span className="ftc-bullet" aria-hidden="true"></span>
                      Market Insights &amp; Educational Analysis
                    </li>
                    <li>
                      <span className="ftc-bullet" aria-hidden="true"></span>
                      Forex Learning &amp; Trading Concepts
                    </li>
                    <li>
                      <span className="ftc-bullet" aria-hidden="true"></span>
                      Important Market Updates
                    </li>
                  </ul>
                  <a
                    className="ftc-card-btn"
                    href="https://t.me/LearningWithPranjal"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className="tg-ico" aria-hidden="true">
                      <use href="#i-tg" />
                    </svg>
                    Join Channel{" "}
                    <span className="sr-only">
                      (opens Telegram in a new tab)
                    </span>
                  </a>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ============ LIFETIME ACCESS PANEL ============ */}
        <section className="container" aria-labelledby="lifetime-title">
          <div className="vip-panel reveal">
            <CanvasScene scene="mini" className="mini-chart" />
            <span className="eyebrow">Lifetime Membership</span>
            <h2 id="lifetime-title">
              🎁 <span className="gold-text">LIFETIME GOLD VIP 2.0 ACCESS</span>
            </h2>
            <p>
              <strong>No Separate Membership Fee</strong> — Complete the
              eligibility and verification steps to request access.
            </p>
            <Link className="btn btn-gold btn-xl" href="/join">
              UNLOCK VIP ACCESS
            </Link>
          </div>
        </section>

        {/* ============ MENTOR ============ */}
        <section className="section" aria-labelledby="mentor-title">
          <div className="container about-grid">
            <div className="reveal">
              <span className="eyebrow">Learn With KENVORACAPITAL</span>
              <h2 id="mentor-title">
                <span className="gold-text">
                  Education, Discipline &amp; Community
                </span>
              </h2>
              <p>
                GOLD VIP 2.0 is built for traders who want to understand the
                market — not chase it. Every lesson, analysis and discussion is
                designed to help you think clearly, plan your trades and manage
                risk responsibly.
              </p>
              <ul className="check-list">
                <li>
                  Structured learning from fundamentals to advanced strategy
                </li>
                <li>
                  Daily analysis that explains the reasoning, not just the
                  levels
                </li>
                <li>Risk management and psychology treated as core skills</li>
                <li>A private, focused community with real-time support</li>
              </ul>
            </div>
            <div
              className="card chart-card reveal"
              style={{ "--d": 2 } as CSSProperties}
              aria-hidden="true"
            >
              <header>
                <span className="pair">XAU / USD</span>
                <span className="tag">Illustrative chart</span>
              </header>
              <CanvasScene scene="mini" />
              <footer>
                Animated illustration for design purposes only — not live market
                data.
              </footer>
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* ============ HOW TO JOIN PREVIEW ============ */}
        <section className="section" aria-labelledby="preview-title">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">3 Simple Steps</span>
              <h2 id="preview-title">
                <span className="gold-text">YOUR PATH TO GOLD VIP 2.0</span>
              </h2>
              <p>
                Request your lifetime access in three straightforward steps.
              </p>
            </div>
            <div className="steps-preview">
              <Link
                className="card step-mini reveal"
                href="/join#step-1"
                style={{ "--d": 0 } as CSSProperties}
              >
                <span className="step-no">STEP 01</span>
                <h3>Open Your Trading Account</h3>
                <p>Register with any one of our official partner brokers.</p>
              </Link>
              <Link
                className="card step-mini reveal"
                href="/join#step-2"
                style={{ "--d": 1 } as CSSProperties}
              >
                <span className="step-no">STEP 02</span>
                <h3>Fund Your Account &amp; Place a Trade</h3>
                <p>
                  Fund your own broker account and place a trade in any
                  available pair.
                </p>
              </Link>
              <Link
                className="card step-mini reveal"
                href="/join#step-3"
                style={{ "--d": 2 } as CSSProperties}
              >
                <span className="step-no">STEP 03</span>
                <h3>Verify &amp; Request VIP Access</h3>
                <p>
                  Share your verification details with our official support
                  team.
                </p>
              </Link>
            </div>
            <div className="center-cta reveal">
              <Link className="btn btn-gold btn-xl" href="/join">
                👑 JOIN GOLD VIP 2.0 NOW
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
