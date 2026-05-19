import type { Metadata } from "next";
import { EB_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// GT Sectra is paywalled. EB Garamond serves as the long-form serif —
// closest free analog with a similar editorial weight and italic.
// Weights trimmed to what the page actually consumes (400 body, 500 hero +
// titles, 600 callouts) and italic restricted to the two weights that use
// it. Each weight/style pair is its own woff2; trimming the set cuts the
// font payload roughly in half.
//
// display: "optional" — if EB Garamond hasn't arrived within ~100ms the
// browser keeps the metric-adjusted Georgia fallback and never swaps. The
// LCP element is the hero h1 and the deck blurb, both serif; under "swap"
// the late font arrival pushed mobile LCP past 3s. With "optional", first
// paint and LCP land on the fallback (visually near-identical thanks to
// adjustFontFallback) and the Garamond load happens out of band for
// subsequent navigations once it's cached.
const ebGaramond = EB_Garamond({
  variable: "--font-serif-stack",
  subsets: ["latin"],
  display: "optional",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

// Inter is used only on the eyebrow + a couple of UI labels (500/600).
const inter = Inter({
  variable: "--font-sans-stack",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600"],
});

// JetBrains Mono drives the cockpit / unix demos. 500 is the dominant
// weight; 400 stays for inline mono runs inside body copy.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-stack",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

// Site-wide metadata. metadataBase points at the pages.dev URL until a
// custom domain is registered, at which point this is the only line that
// needs changing for OG/Twitter previews to resolve against absolute URLs.
export const metadata: Metadata = {
  metadataBase: new URL("https://the-receding-user.pages.dev"),
  title: "The Receding User",
  description:
    "A long-form essay on what happens when AI agents act while we're not watching.",
  authors: [{ name: "Jonny Dubowsky" }],
  openGraph: {
    type: "article",
    title: "The Receding User",
    description:
      "A long-form essay on what happens when AI agents act while we're not watching.",
    url: "https://the-receding-user.pages.dev",
    siteName: "The Receding User",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Receding User",
    description:
      "A long-form essay on what happens when AI agents act while we're not watching.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
