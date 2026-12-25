"use client";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal, Unveil } from "@/components/ui/Motion";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { glimpse } from "@/data/content";

export function Glimpse() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="section-y bg-slate">
      <div className="shell">
        <SectionHead id="portfolio-title" label={glimpse.label} title={glimpse.title}>
          {glimpse.side.map((line) => <p key={line}>{line}</p>)}
        </SectionHead>
        <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-16">
          {glimpse.items.map((item, i) => (
            <li key={item.title} className={i === 0 ? "md:col-span-2" : ""}>
              <Reveal delay={i === 2 ? 0.1 : 0}>
                <button type="button" onClick={() => setIndex(i)} aria-haspopup="dialog" className="group block w-full text-left">
                  <Unveil className={`bg-night ${i === 0 ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]"}`}>
                    <Photo picture={item.image} sizes={i === 0 ? "92vw" : "(max-width: 767px) 120vw, 780px"} className="transition-transform duration-[1.4s] ease-calm group-hover:scale-[1.04]" />
                  </Unveil>
                  <span className="mt-5 flex items-end justify-between gap-6">
                    <span>
                      <span className="eyebrow block text-gold">{item.label}</span>
                      <span className="mt-2 block text-[1.375rem] leading-snug">{item.title}</span>
                      <span className="sr-only">, open larger image</span>
                    </span>
                    <ArrowUpRight className="mb-1 size-5 shrink-0 text-gold transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-[0.9375rem] text-ivory/75">{glimpse.note}</p>
      </div>
      <Lightbox slides={glimpse.items} index={index} onChange={setIndex} />
    </section>
  );
}
