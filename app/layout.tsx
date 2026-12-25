import type { Metadata, Viewport } from "next";
import { Koulen, Work_Sans } from "next/font/google";
import { Experience } from "@/components/providers/Experience";
import { Cursor } from "@/components/ui/Cursor";
import { site } from "@/data/site";
import "./globals.css";

const koulen = Koulen({ weight: "400", subsets: ["latin"], variable: "--font-koulen", display: "swap" });
const work = Work_Sans({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-work", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.brand.url),
  title: { default: site.meta.title, template: `%s | ${site.brand.name}` },
  description: site.meta.description,
  openGraph: { title: site.meta.title, description: site.meta.description, type: "website", images: [{ url: "/media/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#171717" };

// Runs before paint: skip the loader for returning visitors, reduced motion and inner pages.
const boot = `try{if(sessionStorage.getItem("entered")||matchMedia("(prefers-reduced-motion: reduce)").matches||location.pathname!=="/")document.documentElement.dataset.entered=""}catch(e){document.documentElement.dataset.entered=""}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${koulen.variable} ${work.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript><style>{`.loader{display:none!important}html{overflow:auto!important}`}</style></noscript>
      </head>
      <body>
        <Experience>
          {children}
          <Cursor />
        </Experience>
      </body>
    </html>
  );
}
