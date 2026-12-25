import { ArrowLink } from "@/components/ui/Actions";
import { SectionHead } from "@/components/ui/SectionHead";
import { work } from "@/data/content";
import { ProjectGrid } from "./ProjectGrid";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="on-ivory section-y bg-ivory text-navy">
      <div className="shell">
        <SectionHead id="work-title" label={work.label} title={work.title} tone="light">
          <p>{work.side}</p>
          <ArrowLink href="/gallery" tone="light" className="mt-4 text-navy">Open the full gallery</ArrowLink>
        </SectionHead>
        <div className="mt-12 lg:mt-16"><ProjectGrid projects={work.items} /></div>
      </div>
    </section>
  );
}
