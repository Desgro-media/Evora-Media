import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope, Newsreader } from "next/font/google";
import Script from "next/script";
import { MotionProvider } from "@/components/ui/Motion";
import { brand } from "@/data/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], weight: "300", style: "italic", variable: "--font-newsreader", display: "swap" });

const title = `${brand.name} | Exhibition stands and events`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${brand.name}` },
  description: brand.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: brand.name,
    title,
    description: brand.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: `${brand.name}. ${brand.tagline}` }],
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0b1720" };

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} ${dmSans.variable} ${newsreader.variable}`}>
      <head>
        <noscript><style>{`[data-reveal],[data-unveil]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style></noscript>
      </head>
      <body>
        <a href="#main" className="fixed left-4 top-3 z-50 -translate-y-24 bg-gold px-5 py-3 font-medium text-night focus:translate-y-0">Skip to content</a>
        <MotionProvider>{children}</MotionProvider>
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
