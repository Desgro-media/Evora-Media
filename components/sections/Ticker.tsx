"use client";
import { useRef } from "react";
import { ArrowLeft } from "@/components/ui/icons";
import { site } from "@/data/site";
import { useLive } from "@/lib/hooks";

export function Ticker() {
  const root = useRef<HTMLElement>(null);
  useLive(root);
  const steps = [...site.process, ...site.process];
  const num = (i: number) => String((i % site.process.length) + 1).padStart(2, "0");
  return (
    <section ref={root} aria-label="Our process" data-nav="red" className="on-red h-[25vw] overflow-hidden bg-red text-ink md:h-[13vw]">
      <ol className="sr-only">{site.process.map((s) => <li key={s}>{s}</li>)}</ol>
      <div aria-hidden className="marquee h-full items-center" style={{ ["--dur" as string]: "48s" }}>
        {steps.map((s, i) => (
          <span key={i} className="display flex items-center gap-[3vw] pr-[3vw] text-[15vw] whitespace-nowrap transition-opacity duration-300 md:text-[8vw] md:opacity-10 md:hover:opacity-100 motion-reduce:opacity-100">
            {num(i)} {s} <ArrowLeft className="h-[0.42em] w-auto" />
          </span>
        ))}
      </div>
    </section>
  );
}
