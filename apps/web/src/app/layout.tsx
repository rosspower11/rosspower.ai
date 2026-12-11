import type { Metadata, Viewport } from "next";
import { shareImage } from "@/lib/metadata";
import { Anton, Geist_Mono, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SmoothAnchors } from "@/components/layout/SmoothAnchors";
import { GoogleAnalytics } from "@/components/seo/GoogleAnalytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";
import { siteGraph } from "@/lib/structured-data";
import { asset } from "@rosspower/ui/lib/asset";
import "./globals.css";

/** H1 only: the big all-caps display line. */
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

/** The italic "voice" accents and the hero line. */
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

/** Headings, names and numbers (the same face as aip100.com). */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

/** Section labels and small facts. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

/** Homepage SEO, from the build pack (00. START HERE). */
const title = "Ross Power | Founder of AI Powered, AI speaker and educator";
const description =
  "Ross Power is the founder of AI Powered, based in Dubai. He trains teams, sets up AI inside companies, helps experts turn what they know into products, and speaks internationally.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Ross Power" },
  description,
  alternates: { canonical: "/" },
  // The "rp" mark, white on black, from the R2 assets bucket (images/brand).
  icons: {
    icon: [
      { url: asset("images/brand/favicon-32.png"), sizes: "32x32", type: "image/png" },
      { url: asset("images/brand/favicon-16.png"), sizes: "16x16", type: "image/png" },
    ],
    apple: asset("images/brand/apple-touch-icon.png"),
  },
  openGraph: {
    type: "website",
    siteName: "Ross Power",
    locale: "en_GB",
    title,
    description,
    url: "/",
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", creator: "@rosspower", title, description, images: [shareImage] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${anton.variable} ${instrumentSerif.variable} ${geistMono.variable} ${plexMono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={siteGraph} />
        <SiteHeader />
        <SmoothAnchors />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
