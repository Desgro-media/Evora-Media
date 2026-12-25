"use client";
import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLink } from "@/components/ui/Actions";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Motion";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { films, services, type Service } from "@/data/content";
import { StandGallery } from "./StandGallery";

const SIZES = "(max-width: 1023px) 90vw, 620px";

function Panel({ service }: { service: Service }) {
  return (
    <>
      {service.gallery ? (
        // Opens on the double-decker, the concept shown in the hero.
        <StandGallery slides={service.gallery} start={2} sizes={SIZES} />
      ) : (
        service.image && <div className="relative aspect-[4/3] overflow-hidden bg-night sm:aspect-[16/10]"><Photo picture={service.image} sizes={SIZES} /></div>
      )}
      <h3 className={`font-display text-2xl tracking-[-0.03em] ${service.gallery ? "mt-10" : "mt-7"}`}>{service.title}</h3>
      <p className="mt-3 max-w-xl text-ivory/75">{service.text}</p>
      <ul className="mt-5 flex flex-wrap gap-2 text-sm text-ivory/85" aria-label="Included">
        {service.tags.map((tag) => <li key={tag} className="border border-ivory/20 px-3 py-1.5">{tag}</li>)}
      </ul>
      <ArrowLink href={`/contact?service=${service.id}`} className="mt-7">
        {service.cta}
      </ArrowLink>
    </>
  );
}

/**
 * One list for both layouts. On phones each panel opens under its button (accordion);
 * from 1024px the open panel moves into the right-hand column.
 */
export function Services() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(true);
  const anchor = useRef<{ el: HTMLElement; top: number } | null>(null);

  // Keep the tapped row still when the panel above it closes.
  useLayoutEffect(() => {
    if (!anchor.current) return;
    const { el, top } = anchor.current;
    anchor.current = null;
    const moved = el.getBoundingClientRect().top - top;
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: "instant" });
  }, [active, open]);

  const select = (i: number, el: HTMLElement) => {
    anchor.current = { el, top: el.getBoundingClientRect().top };
    const desktop = matchMedia("(min-width: 1024px)").matches;
    setOpen(desktop || i !== active || !open);
    setActive(i);
  };

  return (
    <section id="services" aria-labelledby="services-title" className="section-y bg-navy">
      <div className="shell">
        <SectionHead id="services-title" label={services.label} title={services.title}>
          {services.side.map((line) => <p key={line}>{line}</p>)}
        </SectionHead>

        <Reveal className="mt-12 lg:mt-16">
          <ol className="border-t border-ivory/20 lg:page-grid lg:grid-rows-[repeat(5,auto)_1fr] lg:border-t-0">
            {services.items.map((service, i) => {
              const selected = i === active;
              const expanded = selected && open;
              return (
                <li key={service.id} className="border-b border-ivory/20 lg:contents">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`service-${service.id}`}
                    onClick={(e) => select(i, e.currentTarget)}
                    className={`group flex min-h-18 w-full items-center gap-5 text-left text-xl leading-snug transition-colors duration-300 hover:text-gold lg:col-span-5 lg:col-start-1 lg:min-h-20 lg:border-b lg:border-ivory/20 lg:text-[1.375rem] ${i === 0 ? "lg:border-t" : ""} ${expanded ? "text-gold" : selected ? "lg:text-gold" : ""}`}
                  >
                    <span className="w-5 text-sm opacity-75">0{i + 1}</span>
                    {service.name}
                    {selected ? (
                      <ArrowRight className={`ml-auto size-5 shrink-0 transition-transform duration-500 ease-calm ${expanded ? "rotate-90 lg:rotate-0" : ""}`} />
                    ) : (
                      <ArrowUpRight className="ml-auto size-5 shrink-0 opacity-70 transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    )}
                  </button>
                  <div id={`service-${service.id}`} className={selected ? `${open ? "" : "hidden"} pb-12 pt-2 lg:col-span-6 lg:col-start-7 lg:row-span-6 lg:row-start-1 lg:block lg:p-0` : "hidden"}>
                    {selected && (
                      <m.div key={service.id} initial={i === 0 && !anchor.current ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                        <Panel service={service} />
                      </m.div>
                    )}
                  </div>
                </li>
              );
            })}
            <li className="hidden self-end pt-12 lg:col-span-5 lg:col-start-1 lg:row-start-6 lg:block">
              <Link href="/gallery?show=films" className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden bg-night">
                  <Image src={films.items[0].poster} alt="" fill sizes="640px" className="object-cover transition-transform duration-[1.4s] ease-calm group-hover:scale-[1.04]" />
                </span>
                <span className="flex min-h-11 items-center justify-between border-b border-gold/70 pt-3 pb-2 font-medium transition-colors duration-300 group-hover:text-gold">
                  See our stands on film
                  <ArrowUpRight className="size-5 text-gold transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
