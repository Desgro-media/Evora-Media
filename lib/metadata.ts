import type { Metadata } from "next";
import { brand } from "@/data/content";

/** Page title, description and social preview for an inner page. */
export function pageMetadata({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: brand.name,
      title: `${title} | ${brand.name}`,
      description,
      images: [image ? { url: image } : { url: "/images/og.jpg", width: 1200, height: 630 }],
    },
  };
}
