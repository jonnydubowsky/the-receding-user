import type { Metadata } from "next";
import { EB_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// GT Sectra is paywalled. EB Garamond serves as the long-form serif —
// closest free analog with a similar editorial weight and italic.
const ebGaramond = EB_Garamond({
  variable: "--font-serif-stack",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans-stack",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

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
