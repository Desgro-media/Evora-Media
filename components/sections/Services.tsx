"use client";
import Image from "next/image";
import { useRef } from "react";
import { ArrowRight } from "@/components/ui/icons";
import { SmartLink } from "@/components/ui/SmartLink";
import { site } from "@/data/site";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

export function Services() {
  const root = useRef<HTMLElement>(null);
  const { items, linkLabel } = site.services;

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".svc");
    const splits = cards.map((c) => SplitText.create(c.querySelector(".svc-desc"), { type: "lines", mask: "lines", linesClass: "line", propIndex: true, autoSplit: true, aria: "none" }));
    const mm = gsap.matchMedia();
    // No hover on small or touch screens: a card activates while it covers the middle of the viewport
    mm.add("(max-width: 767.98px), (hover: none)", () => {
      cards.forEach((c) => ScrollTrigger.create({ trigger: c, start: "top 55%", end: "bottom 45%", onToggle: (s) => { c.dataset.active = String(s.isActive); } }));
      return () => cards.forEach((c) => { c.dataset.active = "false"; });
    });
    return () => splits.forEach((s) => s.revert());
  }, { scope: root });

  const set = (el: HTMLElement, on: boolean) => { if (matchMedia("(min-width: 768px) and (hover: hover)").matches) el.dataset.active = String(on); };

  return (
    <section ref={root} id="services" aria-label="Services" data-nav="dark" className="grid gap-px border-y border-white bg-white text-white outline-none md:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <article key={s.title} data-active="false" data-hot
          onPointerEnter={(e) => set(e.currentTarget, true)} onPointerLeave={(e) => set(e.currentTarget, false)}
          onFocus={(e) => set(e.currentTarget, true)} onBlur={(e) => set(e.currentTarget, false)}
          className="svc relative flex min-h-[95vw] flex-col overflow-hidden bg-ink px-side py-[7vw] md:min-h-[50vw] md:px-[3vw] md:py-[3vw] lg:px-[1.9vw] lg:py-[2.2vw]">
          <div className="svc-photo absolute inset-0" aria-hidden>
            <Image src={s.image.src} alt="" fill sizes="(min-width:1024px) 26vw, (min-width:768px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-black/75" /><div className="svc-dots absolute inset-0" />
          </div>
          <p className="t-ui relative text-red">{s.label}</p>
          <h2 className="display relative mt-4 text-[13vw] md:mt-[1.2vw] md:text-[7vw] lg:text-[3.7vw]">{s.title}</h2>
          <p className="svc-desc relative mt-4 max-w-[34ch] md:mt-[1.4vw]">{s.description}</p>
          <div className="relative mt-auto flex items-end justify-between pt-8">
            <SmartLink href={s.href} className="t-ui flex min-h-11 flex-col justify-end gap-1.5">
              <span className="flex items-center gap-3">{linkLabel} <ArrowRight className="h-3 w-auto" /></span>
              <span className="svc-line" />
            </SmartLink>
            <span className="svc-num stroke-num display text-[34vw] !leading-[0.75] md:text-[16vw] lg:text-[9.5vw]" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
          </div>
        </article>
      ))}
    </section>
  );
}
