import { Reveal } from "@/components/ui/Motion";
import { SectionHead } from "@/components/ui/SectionHead";
import { markets } from "@/data/content";

export function Markets() {
  return (
    <section id="vision" aria-labelledby="vision-title" className="on-ivory section-y bg-ivory text-navy">
      <div className="shell">
        <SectionHead id="vision-title" label={markets.label} title={markets.title} tone="light">
          <p className="max-w-xs">{markets.side}</p>
        </SectionHead>
        <Reveal>
          <ul className="mt-12 grid border-t border-navy/20 md:grid-cols-3 md:gap-x-8 lg:mt-16">
            {markets.items.map((market, i) => (
              <li key={market.code} className="relative border-navy/20 py-7 not-first:border-t md:pb-2 md:pt-8 md:not-first:border-t-0 md:not-first:before:absolute md:not-first:before:inset-y-0 md:not-first:before:-left-4 md:not-first:before:w-px md:not-first:before:bg-navy/20">
                <p className="eyebrow text-bronze">0{i + 1} / {market.code}</p>
                <h3 className="mt-5 text-[1.375rem] leading-snug">{market.name}</h3>
                <p className="mt-2 text-navy/75">{market.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
