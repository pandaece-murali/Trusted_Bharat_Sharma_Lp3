import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#060608",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "GOLD VIP 2.0 — Lifetime VIP Trading Community by KENVORACAPITAL",
  description:
    "GOLD VIP 2.0 is an exclusive trading education and community platform by KENVORACAPITAL: daily market analysis, live updates, private strategies, course lectures, risk management guidance and real-time support. Lifetime access with no separate membership fee.",
  robots: { index: true, follow: true },
  openGraph: {
    siteName: "GOLD VIP 2.0",
    type: "website",
    title: "GOLD VIP 2.0 — Lifetime VIP Trading Community by KENVORACAPITAL",
    description:
      "Join KENVORACAPITAL's exclusive trading education community. Premium market education, trading insights, risk management and real-time support — lifetime access, no separate membership fee.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GOLD VIP 2.0 — Lifetime VIP Trading Community by KENVORACAPITAL",
    description:
      "Premium trading education, market analysis and community support with KENVORACAPITAL. Lifetime access, no separate membership fee.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="js" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Cormorant+Garamond:ital,wght@1,600&family=Manrope:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body id="top" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
