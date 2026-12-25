import { PageFrame } from "@/components/layout/PageFrame";
import { PageHero } from "@/components/layout/PageHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { GalleryBrowser } from "@/components/sections/GalleryBrowser";
import { glimpse, pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Gallery", description: pages.gallery.description, path: "/gallery" });

export default function Gallery() {
  return (
    <PageFrame>
      <PageHero {...pages.gallery} />
      <section aria-label="Photos and films" className="on-ivory bg-ivory pb-20 pt-10 text-navy lg:pb-32 lg:pt-14">
        <div className="shell">
          <GalleryBrowser />
          <p className="mt-14 text-[0.9375rem] text-navy/75">Design concepts: {glimpse.note.charAt(0).toLowerCase() + glimpse.note.slice(1)}</p>
        </div>
      </section>
      <CallToAction />
    </PageFrame>
  );
}
