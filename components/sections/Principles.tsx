import { Reveal, Rule } from "@/components/ui/Motion";
import { SectionHead } from "@/components/ui/SectionHead";
import { principles } from "@/data/content";

export function Principles() {
  return (
    <section aria-labelledby="principles-title" className="section-y bg-navy">
      <div className="shell">
        <SectionHead id="principles-title" label={principles.label} title={principles.title} />
        <ul className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3 lg:mt-16">
          {principles.items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 0.08} className="relative h-full pt-6">
                <Rule delay={i * 0.12} />
                <h3 className="text-[1.375rem] leading-snug">{item.title}</h3>
                <p className="mt-3 text-ivory/75">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
