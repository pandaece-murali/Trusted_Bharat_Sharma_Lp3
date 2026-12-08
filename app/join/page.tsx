import type { Metadata } from "next";
import { SvgSprites } from "../components/SvgSprites";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { PageEffects } from "../components/PageEffects";
import { JoinClient } from "./JoinClient";

export const metadata: Metadata = {
  title: "How to Join GOLD VIP 2.0 — 3 Steps to Lifetime VIP Access",
  description:
    "Follow 3 simple steps to request lifetime GOLD VIP 2.0 access: open an account with an official partner broker (XM, Delta India, Vantage or Exness), fund your own account and place a trade, then verify with official support on WhatsApp.",
  openGraph: {
    title: "How to Join GOLD VIP 2.0 — 3 Steps to Lifetime VIP Access",
    description:
      "Open a partner broker account, fund your own account and place a trade, then verify with KENVORACAPITAL's official support team to request lifetime GOLD VIP 2.0 access.",
  },
  twitter: {
    title: "How to Join GOLD VIP 2.0",
    description:
      "Three simple steps to request lifetime GOLD VIP 2.0 access with KENVORACAPITAL.",
  },
};

export default function JoinPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SvgSprites />
      <PageEffects />
      <SiteHeader activePage="join" />
      <JoinClient />
      <SiteFooter />
    </>
  );
}
