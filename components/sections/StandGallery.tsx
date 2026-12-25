"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "@/components/ui/icons";
import { Photo } from "@/components/ui/Photo";
import type { StandConcept } from "@/data/content";

const SLIDE_MS = 5000;
const two = (n: number) => String(n).padStart(2, "0");
const control = "grid h-11 min-w-11 place-items-center border border-ivory/40 bg-night/75 transition-colors duration-300 hover:border-gold hover:text-gold";

export function StandGallery({ slides, start = 0, sizes }: { slides: StandConcept[]; start?: number; sizes: string }) {
  const [index, setIndex] = useState(start);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  // Slides are added as they are needed, so all ten images never load at once.
  const [mounted, setMounted] = useState(() => new Set([start]));
  const root = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  const show = (next: number) => {
    const target = (next + count) % count;
    setMounted((seen) => new Set(seen).add(target));
    setIndex(target);
  };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const next = (index + 1) % count;
    const preload = setTimeout(() => setMounted((seen) => new Set(seen).add(next)), 1000);
    const advance = setTimeout(() => setIndex(next), SLIDE_MS);
    return () => {
      clearTimeout(preload);
      clearTimeout(advance);
    };
  }, [playing, inView, index, count]);

  const current = slides[index];
  return (
    <div role="group" aria-roledescription="carousel" aria-label="Stand design concepts">
      <div
        ref={root}
        className="relative aspect-[4/3] touch-pan-y overflow-hidden bg-night sm:aspect-[16/10]"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const distance = e.changedTouches[0].clientX - (touchX.current ?? e.changedTouches[0].clientX);
          if (Math.abs(distance) > 40) show(index + (distance < 0 ? 1 : -1));
        }}
      >
        {slides.map((slide, i) => mounted.has(i) && (
          <div key={slide.name} aria-hidden={i !== index} className={`absolute inset-0 transition-opacity duration-1000 ease-calm starting:opacity-0 ${i === index ? "z-1" : "opacity-0"}`}>
            <Photo picture={slide.image} sizes={sizes} />
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 z-2 flex items-center justify-between bg-linear-to-t from-night/90 to-transparent p-3 pt-14 sm:p-4 sm:pt-16">
          <p className="text-sm tabular-nums tracking-[0.12em]"><span className="sr-only">Concept </span>{two(index + 1)} / {two(count)}</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => show(index - 1)} aria-label="Previous concept" className={control}><ArrowRight className="size-4 rotate-180" /></button>
            <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className={`${control} grid-flow-col gap-2 px-4 text-sm`}>
              {playing ? "Pause" : "Play"}{playing ? <Pause /> : <Play />}
            </button>
            <button type="button" onClick={() => show(index + 1)} aria-label="Next concept" className={control}><ArrowRight className="size-4" /></button>
          </div>
        </div>
      </div>

      <div aria-live={playing ? "off" : "polite"} className="min-h-26 pt-5 sm:min-h-22">
        <p className="text-xl leading-snug">{current.name}</p>
        <p className="mt-1 text-ivory/70">{current.caption}</p>
      </div>
      <ul className="mt-4 grid auto-rows-fr grid-cols-2 gap-2" aria-label="Choose a concept">
        {slides.map((slide, i) => (
          <li key={slide.name}>
            <button
              type="button"
              aria-pressed={i === index}
              onClick={() => { show(i); setPlaying(false); }}
              className={`flex h-full min-h-11 w-full items-center gap-3 border px-3 py-2 text-left text-sm leading-tight transition-colors duration-300 ${i === index ? "border-gold bg-gold text-night" : "border-ivory/35 hover:border-gold hover:text-gold"}`}
            >
              <span className="hidden opacity-75 sm:inline">{two(i + 1)}</span>
              {slide.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
