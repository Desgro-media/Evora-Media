import { PageFrame } from "@/components/layout/PageFrame";
import { PageHero } from "@/components/layout/PageHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { ArrowLink } from "@/components/ui/Actions";
import { pages, work } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Our work", description: pages.work.description, path: "/work" });

export default function WorkPage() {
  return (
    <PageFrame>
      <PageHero {...pages.work} />
      <section aria-label="Projects" className="on-ivory section-y bg-ivory text-navy">
        <div className="shell">
          <ProjectGrid projects={work.items} heading="h2" />
          <ArrowLink href="/gallery" tone="light" className="mt-14">Open the full gallery</ArrowLink>
        </div>
      </section>
      <CallToAction />
    </PageFrame>
  );
}
