import type { MetadataRoute } from "next";
import { work } from "@/data/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/work", ...work.items.map((item) => `/work/${item.slug}`), "/gallery", "/contact"];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
