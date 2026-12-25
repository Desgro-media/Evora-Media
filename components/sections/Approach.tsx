import { ArrowLink } from "@/components/ui/Actions";
import { Reveal } from "@/components/ui/Motion";
import { Title } from "@/components/ui/Title";
import { approach } from "@/data/content";

export function Approach({ numbered = true }: { numbered?: boolean }) {
  return (
    <section id="studio" aria-labelledby="studio-title" className="on-ivory section-y bg-ivory text-navy">
      <div className="shell page-grid gap-y-10">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow">{numbered ? approach.label : approach.label.replace(/^\d+ \/ /, "")}</p>
          <Title id="studio-title" lines={approach.title} tone="light" className="mt-6" />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <p className="text-xl leading-relaxed lg:text-[1.375rem]">{approach.lead}</p>
          <p className="mt-6 text-navy/75">{approach.body}</p>
          <ArrowLink href={approach.link.href} tone="light" className="mt-7">{approach.link.label}</ArrowLink>
          <ul className="eyebrow mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-navy/20 pt-6 text-navy/80">
            {approach.footnotes.map((note, i) => (
              <li key={note} className={i ? "sm:border-l sm:border-navy/30 sm:pl-6" : ""}>{note}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
