import { ArrowLink } from "@/components/ui/Actions";
import { Reveal, Rule } from "@/components/ui/Motion";
import { SectionHead } from "@/components/ui/SectionHead";
import { process } from "@/data/content";

/** Section numbers belong to the home page sequence, so other pages hide them. */
export function Process({ numbered = true }: { numbered?: boolean }) {
  return (
    <section id="process" aria-labelledby="process-title" className="section-y bg-navy">
      <div className="shell">
        <SectionHead id="process-title" label={numbered ? process.label : process.label.replace(/^\d+ \/ /, "")} title={process.title}>
          <ArrowLink href={process.link.href} className="text-ivory">{process.link.label}</ArrowLink>
        </SectionHead>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.08} className="relative h-full pt-6">
                <Rule delay={i * 0.12} />
                <p aria-hidden className="text-sm tabular-nums text-gold">0{i + 1}</p>
                <h3 className="mt-6 text-[1.375rem] leading-snug lg:mt-10">{step.title}</h3>
                <p className="mt-3 text-ivory/75">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
