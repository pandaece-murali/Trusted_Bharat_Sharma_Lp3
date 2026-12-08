"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface SiteHeaderProps {
  activePage: "home" | "join";
}

export function SiteHeader({ activePage }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1080) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className="container nav" aria-label="Main navigation">
        <Link aria-label="KENVORACAPITAL home" className="brand" href="/">
          <svg className="brand-mark" aria-hidden="true">
            <use href="#kenvora-mark" />
          </svg>
          <span className="brand-name">
            <span className="gold-text">KENVORACAPITAL</span>
            <small>GOLD VIP 2.0</small>
          </span>
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul
          className={`nav-links${menuOpen ? " is-open" : ""}`}
          id="nav-menu"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) closeMenu();
          }}
        >
          <li>
            <Link
              aria-current={activePage === "home" ? "page" : undefined}
              href="/"
            >
              Home
            </Link>
          </li>
          <li>
            <Link href="/#benefits">Benefits</Link>
          </li>
          <li className="nav-pair">
            <Link
              aria-current={activePage === "join" ? "page" : undefined}
              className="nav-pair-link"
              href="/join"
            >
              <svg className="nav-ico" aria-hidden="true">
                <use href="#crown" />
              </svg>
              How to Join
            </Link>
            <a
              className="tg-link wa-link"
              href="https://api.whatsapp.com/send/?phone=9185747%2016196"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="tg-ico" aria-hidden="true">
                <use href="#i-wa" />
              </svg>
              WhatsApp Support{" "}
              <span className="sr-only">(opens WhatsApp in a new tab)</span>
            </a>
          </li>
          <li className="nav-free-item">
            <Link className="nav-free" href="/#free-telegram">
              <span className="nav-free-ico" aria-hidden="true">
                <svg>
                  <use href="#i-tg" />
                </svg>
              </span>
              <span className="nav-free-text">
                <span className="nav-free-title">Free Telegram</span>
                <span className="nav-free-handle">
                  KENVORACAPITAL community
                </span>
              </span>
              <span className="nav-free-tag" aria-hidden="true">
                FREE
              </span>
            </Link>
          </li>
          <li>
            <Link className="btn btn-gold" href="/join">
              👑 Join Now
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
