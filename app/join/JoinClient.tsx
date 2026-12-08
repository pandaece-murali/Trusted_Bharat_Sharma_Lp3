"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { CanvasScene } from "../components/CanvasScene";

const BROKERS = [
  {
    id: "xm",
    logo: "XM",
    label: "Broker 1",
    name: "XM",
    url: "https://www.xm.com/gw.php?gid=259398",
    code: "Pranjal",
    cta: "OPEN XM ACCOUNT",
    delay: 0,
    wide: false,
    copiedLabel: "Copied",
  },
  {
    id: "delta",
    logo: "Δ",
    label: "Broker 2",
    name: "DELTA INDIA",
    url: "https://www.delta.exchange/?code=MXRKOH",
    code: "MXRKOH",
    cta: "OPEN DELTA INDIA ACCOUNT",
    delay: 1,
    wide: false,
    copiedLabel: "Copied",
  },
  {
    id: "vantage",
    logo: "V",
    label: "Broker 3",
    name: "VANTAGE",
    url: "https://vigco.co/la-com/Pranjal",
    code: "Pranjal",
    cta: "OPEN VANTAGE ACCOUNT",
    delay: 0,
    wide: false,
    copiedLabel: "Copied",
  },
  {
    id: "exness",
    logo: "EX",
    label: "Broker 4",
    name: "EXNESS",
    url: "https://one.exness-track.com/a/adypqhi051",
    code: "adypqhi051",
    cta: "OPEN EXNESS ACCOUNT",
    delay: 1,
    wide: true,
    copiedLabel: "Copied Successfully!",
  },
];

function fallbackCopy(text: string): boolean {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "-1000px";
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return fallbackCopy(text);
    }
  }
  return fallbackCopy(text);
}

export function JoinClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string>("");
  const [toastVisible, setToastVisible] = useState(false);
  const [railHeight, setRailHeight] = useState("0%");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [barFills, setBarFills] = useState<number[]>([0, 0]);

  const timelineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 2400);
  };

  const handleCopy = async (id: string, code: string) => {
    const ok = await copyText(code);
    if (ok) {
      setCopiedId(id);
      showToast(`Partner code “${code}” copied`);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 2000);
    } else {
      showToast(`Copy not supported — partner code: ${code}`);
    }
  };

  useEffect(() => {
    let ticking = false;
    const updateTimeline = () => {
      ticking = false;
      const timeline = timelineRef.current;
      if (!timeline) return;
      const rect = timeline.getBoundingClientRect();
      const anchor = window.innerHeight * 0.55;
      const progress = Math.max(0, Math.min(1, (anchor - rect.top) / rect.height));
      setRailHeight(`${(progress * 100).toFixed(2)}%`);

      let currentActive = -1;
      stepRefs.current.forEach((step, i) => {
        if (!step) return;
        const r = step.getBoundingClientRect();
        if (r.top < anchor) currentActive = i;
      });
      setActiveIndex(currentActive);

      const nextFills = [0, 0];
      for (let i = 0; i < 2; i++) {
        if (i < currentActive) {
          nextFills[i] = 1;
        } else if (i === currentActive && stepRefs.current[i] && stepRefs.current[i + 1]) {
          const a = stepRefs.current[i]!.getBoundingClientRect().top;
          const b = stepRefs.current[i + 1]!.getBoundingClientRect().top;
          nextFills[i] = Math.max(0, Math.min(1, (anchor - a) / (b - a)));
        }
      }
      setBarFills(nextFills);
    };

    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateTimeline);
      }
    };

    updateTimeline();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <main id="main">
      {/* ============ PAGE HERO ============ */}
      <section className="page-hero" aria-labelledby="join-title">
        <CanvasScene scene="hero" className="hero-canvas" />
        <div className="container">
          <span className="eyebrow enter" style={{ "--d": 0 } as CSSProperties}>
            Lifetime VIP Access
          </span>
          <h1
            id="join-title"
            className="enter"
            style={{ "--d": 1 } as CSSProperties}
          >
            👑 <span className="gold-text">HOW TO JOIN GOLD VIP 2.0</span>
          </h1>
          <p className="enter" style={{ "--d": 2 } as CSSProperties}>
            Follow these 3 simple steps to request your lifetime GOLD VIP 2.0
            access.
          </p>

          <ol
            className="tracker enter"
            style={{ "--d": 3 } as CSSProperties}
            aria-label="Joining progress"
          >
            <li
              className={
                0 < activeIndex
                  ? "is-done"
                  : 0 === activeIndex
                    ? "is-active"
                    : undefined
              }
            >
              <a href="#step-1">
                <span className="bubble">01</span>Register
              </a>
              <span
                className="bar"
                aria-hidden="true"
                style={{ "--fill": barFills[0].toFixed(3) } as CSSProperties}
              ></span>
            </li>
            <li
              className={
                1 < activeIndex
                  ? "is-done"
                  : 1 === activeIndex
                    ? "is-active"
                    : undefined
              }
            >
              <a href="#step-2">
                <span className="bubble">02</span>Fund &amp; Trade
              </a>
              <span
                className="bar"
                aria-hidden="true"
                style={{ "--fill": barFills[1].toFixed(3) } as CSSProperties}
              ></span>
            </li>
            <li
              className={
                2 < activeIndex
                  ? "is-done"
                  : 2 === activeIndex
                    ? "is-active"
                    : undefined
              }
            >
              <a href="#step-3">
                <span className="bubble">03</span>Verify
              </a>
            </li>
          </ol>
        </div>
      </section>

      <section
        className="section"
        aria-label="Joining steps"
        style={{ paddingTop: "clamp(40px, 6vw, 70px)" }}
      >
        <div className="container">
          <div className="timeline" ref={timelineRef}>
            <div className="timeline-rail" aria-hidden="true">
              <span style={{ height: railHeight }}></span>
            </div>

            {/* ============ STEP 1 ============ */}
            <article
              id="step-1"
              ref={(el) => {
                stepRefs.current[0] = el;
              }}
              className={`step${activeIndex >= 0 ? " is-active" : ""}`}
              aria-labelledby="step-1-title"
            >
              <div className="step-node" aria-hidden="true">
                01
              </div>
              <div className="reveal">
                <span className="step-label">Step 01</span>
                <h2 id="step-1-title">
                  <span className="gold-text">OPEN YOUR TRADING ACCOUNT</span>
                </h2>
                <p className="step-intro">
                  Register your trading account using any ONE of our official
                  partner broker links below.
                </p>
              </div>

              <div className="broker-grid" id="brokers">
                {BROKERS.map((broker) => {
                  const isCopied = copiedId === broker.id;
                  return (
                    <div
                      key={broker.id}
                      className="card broker reveal"
                      style={{ "--d": broker.delay } as CSSProperties}
                    >
                      <div className="broker-top">
                        <div className="broker-logo" aria-hidden="true">
                          {broker.logo}
                        </div>
                        <div className="meta">
                          <small>{broker.label}</small>
                          <h3>{broker.name}</h3>
                        </div>
                      </div>
                      <div>
                        <span className="field-label">
                          Partner Registration Link
                        </span>
                        <a
                          className="link-box"
                          href={broker.url}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                        >
                          {broker.url}
                        </a>
                      </div>
                      <div>
                        <span className="field-label">Partner Code</span>
                        <div
                          className={`code-row${broker.wide ? " code-row--wide" : ""}`}
                        >
                          <span className="code-value">{broker.code}</span>
                          <button
                            className={`copy-btn${isCopied ? " is-copied" : ""}`}
                            type="button"
                            onClick={() => handleCopy(broker.id, broker.code)}
                            aria-label={`Copy ${broker.name} partner code ${broker.code}`}
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <rect x="9" y="9" width="12" height="12" rx="2" />
                              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                            </svg>
                            <span className="copy-label">
                              {isCopied ? broker.copiedLabel : "Copy"}
                            </span>
                          </button>
                        </div>
                      </div>
                      <a
                        className="btn btn-gold"
                        href={broker.url}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                      >
                        {broker.cta}{" "}
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* ============ STEP 2 ============ */}
            <article
              id="step-2"
              ref={(el) => {
                stepRefs.current[1] = el;
              }}
              className={`step${activeIndex >= 1 ? " is-active" : ""}`}
              aria-labelledby="step-2-title"
            >
              <div className="step-node" aria-hidden="true">
                02
              </div>
              <div className="reveal">
                <span className="step-label">Step 02</span>
                <h2>
                  <span className="gold-text">
                    FUND YOUR ACCOUNT &amp; PLACE A TRADE
                  </span>
                </h2>
              </div>
              <div className="card panel reveal">
                <h3 id="step-2-title">
                  💰 <span className="gold-text">FUND YOUR TRADING ACCOUNT</span>
                </h3>
                <p>
                  Deposit $100–$2,000 into your registered trading account,
                  according to your selected broker&apos;s requirements, and
                  place a trade in any available trading pair.
                </p>
                <ul className="ticks">
                  <li>
                    <span className="tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    </span>
                    Fund your own broker trading account.
                  </li>
                  <li>
                    <span className="tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    </span>
                    Place a trade in an available trading pair.
                  </li>
                  <li>
                    <span className="tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    </span>
                    Keep your funded account confirmation ready for
                    verification.
                  </li>
                </ul>
                <div className="notice" role="note">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                  </svg>
                  <p>
                    <strong>Important:</strong> Your trading deposit remains in
                    your own brokerage account. Do not send funds to our support
                    team. Trading involves financial risk.
                  </p>
                </div>
              </div>
            </article>

            {/* ============ STEP 3 ============ */}
            <article
              id="step-3"
              ref={(el) => {
                stepRefs.current[2] = el;
              }}
              className={`step${activeIndex >= 2 ? " is-active" : ""}`}
              aria-labelledby="step-3-title"
            >
              <div className="step-node" aria-hidden="true">
                03
              </div>
              <div className="reveal">
                <span className="step-label">Step 03</span>
                <h2 id="step-3-title">
                  ✅{" "}
                  <span className="gold-text">
                    VERIFY YOUR ACCOUNT &amp; REQUEST VIP ACCESS
                  </span>
                </h2>
                <p className="step-intro">
                  After completing the registration and funding steps, contact
                  our official support team to request your GOLD VIP 2.0
                  membership.
                </p>
              </div>
              <div className="card panel reveal">
                <h3>What to share with support</h3>
                <ul className="ticks">
                  <li>
                    <span className="tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    </span>
                    Your MT5 ID or trading account ID, where applicable.
                  </li>
                  <li>
                    <span className="tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    </span>
                    Funded trading account screenshot.
                  </li>
                  <li>
                    <span className="tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    </span>
                    Broker name used for registration.
                  </li>
                </ul>
                <div className="notice privacy" role="note">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10Z" />
                    <rect x="9" y="10" width="6" height="5" rx="1" />
                    <path d="M10.5 10V8.5a1.5 1.5 0 0 1 3 0V10" />
                  </svg>
                  <p>
                    <strong>Privacy reminder:</strong> Never share your trading
                    password, OTP, recovery codes, or sensitive payment details.
                    Send account verification details only through the official
                    support channel.
                  </p>
                </div>

                <div className="verify-cta">
                  <a
                    className="btn btn-gold btn-lg btn-verify"
                    href="https://api.whatsapp.com/send/?phone=9185747%2016196"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className="tg-ico" aria-hidden="true">
                      <use href="#i-wa" />
                    </svg>
                    VERIFY &amp; JOIN GOLD VIP 2.0{" "}
                    <span className="sr-only">
                      (opens WhatsApp in a new tab)
                    </span>
                  </a>
                  <p>
                    Once your registration and account eligibility are
                    successfully verified by our official support team, you can
                    receive GOLD VIP 2.0 access.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============ FREE TELEGRAM CHANNEL ============ */}
      <section
        className="section free-channel-wrap free-channel-wrap--tight"
        aria-labelledby="free-channel-title"
      >
        <div className="container">
          <div className="free-channel reveal">
            <div className="fc-orb" aria-hidden="true">
              <span className="fc-ring"></span>
              <span className="fc-ring fc-ring--2"></span>
              <svg className="fc-orb-ico">
                <use href="#i-tg" />
              </svg>
            </div>
            <div className="fc-body">
              <span className="fc-badge">100% FREE · Open to Everyone</span>
              <h2 id="free-channel-title">
                Join My <span className="fc-accent">Free Telegram</span> Channel
              </h2>
              <p>
                Not ready for VIP yet? Start learning with KENVORACAPITAL for free
                — market education, trading insights and community updates,
                straight to your Telegram.
              </p>
              <ul className="fc-chips">
                <li>📚 Free Learning</li>
                <li>📊 Market Insights</li>
                <li>🔔 Community Updates</li>
              </ul>
              <div className="fc-actions">
                <a
                  className="btn btn-telegram btn-lg fc-btn"
                  href="https://t.me/LearningWithPranjal"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="tg-ico" aria-hidden="true">
                    <use href="#i-tg" />
                  </svg>
                  JOIN FREE CHANNEL{" "}
                  <span className="sr-only">(opens Telegram in a new tab)</span>
                </a>
                <span className="fc-handle">@LearningWithPranjal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FINAL BANNER ============ */}
      <section className="container" aria-labelledby="final-title">
        <div className="final-banner reveal">
          <h2 id="final-title">👑 YOUR GOLD VIP 2.0 JOURNEY STARTS HERE</h2>
          <p>Learn. Analyze. Manage Risk. Grow Your Trading Knowledge.</p>
          <a
            className="btn btn-telegram btn-whatsapp btn-xl"
            href="https://api.whatsapp.com/send/?phone=9185747%2016196"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="tg-ico" aria-hidden="true">
              <use href="#i-wa" />
            </svg>
            CONTACT OFFICIAL SUPPORT{" "}
            <span className="sr-only">(opens WhatsApp in a new tab)</span>
          </a>
        </div>
      </section>

      <div
        className={`toast${toastVisible ? " is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </main>
  );
}
