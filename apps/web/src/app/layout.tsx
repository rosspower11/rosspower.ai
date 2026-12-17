import type { Metadata, Viewport } from "next";
import { shareImage } from "@/lib/metadata";
import { DM_Mono, Zalando_Sans } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Motion } from "@/components/layout/Motion";
import { SmoothAnchors } from "@/components/layout/SmoothAnchors";
import { GoogleAnalytics } from "@/components/seo/GoogleAnalytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";
import { siteGraph } from "@/lib/structured-data";
import { asset } from "@rosspower/ui/lib/asset";
import "./globals.css";

/** Headlines and body: the same face as aipowered.xyz and aip100.com. */
const zalando = Zalando_Sans({
  variable: "--font-zalando",
  subsets: ["latin"],
  weight: "variable",
});

/** Labels, buttons, numbers. */
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

/**
 * Runs before the first paint: the saved theme (charcoal unless the visitor chose paper), and
 * html.anim so things can rise in. If the page's script never starts, .anim comes off again.
 */
const boot = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem('rp-theme')}catch(e){}
d.dataset.theme=t==='light'||t==='dark'?t:'dark';
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('anim');
setTimeout(function(){if(!window.__rpReady)d.classList.remove('anim')},3000)}})();`;

/** Homepage SEO, from the build pack (00. START HERE). */
const title = "Ross Power | Founder of AI Powered, AI speaker and educator";
const description =
  "Ross Power is the founder of AI Powered. He trains teams, sets up AI inside companies, helps experts turn what they know into products, and speaks internationally.";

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
  themeColor: "#1a1a1a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" data-theme="dark" suppressHydrationWarning className={`${zalando.variable} ${dmMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={siteGraph} />
        <SiteHeader />
        <SmoothAnchors />
        <Motion />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
