"use client";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { TextReveal, WithStop } from "@/components/ui/TextReveal";
import { site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

const Mark = ({ className }: { className: string }) => (
  <svg viewBox="0 0 220 150" className={className} aria-hidden fill="#FF0033"><path d="M44 0h62L62 150H0zM158 0h62l-44 150h-62z" /></svg>
);

export function Quote() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const scrollTrigger = { trigger: root.current, start: "top 60%", once: true };
      gsap.from(".q-left", { xPercent: -140, duration: 1.1, ease: "power3.out", scrollTrigger });
      gsap.from(".q-right", { xPercent: 140, duration: 1.1, ease: "power3.out", scrollTrigger });
    });
  }, { scope: root });
  return (
    <section ref={root} aria-label="Studio statement" data-nav="dark" className="relative flex min-h-[90dvh] flex-col items-center justify-center overflow-hidden bg-ink px-side py-[44vw] text-center text-white md:min-h-[56vw] md:py-[12vw]">
      <Mark className="q-left absolute top-[12vw] w-[30vw] max-md:left-[6vw] md:top-[5vw] md:left-[4vw] md:w-[15vw]" />
      <TextReveal className="display t-statement mb-10 max-w-[86vw] md:mb-[3vw] md:max-w-[58vw]"><WithStop>{site.quote.text}</WithStop></TextReveal>
      <Button href={site.quote.cta.href}>{site.quote.cta.label}</Button>
      <Mark className="q-right absolute right-[6vw] bottom-[12vw] w-[30vw] md:right-[4vw] md:bottom-[5vw] md:w-[15vw]" />
    </section>
  );
}
