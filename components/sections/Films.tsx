"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@/components/ui/icons";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Motion";
import { SectionHead } from "@/components/ui/SectionHead";
import { films } from "@/data/content";
import { filmSlide } from "@/lib/gallery";

const slides = films.items.map(filmSlide);

/** Silent showreel. Downloads only when it comes near, and plays only while it is on screen. */
function Showreel() {
  const video = useRef<HTMLVideoElement>(null);
  const [wanted, setWanted] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setWanted(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    if (video.current) observer.observe(video.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (wanted && inView) video.current?.play().catch((error: DOMException) => {
      // The browser refused autoplay. Quick scrolling also rejects play(), which is harmless.
      if (error.name === "NotAllowedError") setWanted(false);
    });
    else video.current?.pause();
  }, [wanted, inView]);

  return (
    <div className="relative aspect-video overflow-hidden bg-navy lg:aspect-[21/9]">
      <Image src={films.reel.poster} alt="" fill sizes="92vw" className="object-cover" />
      <video ref={video} src={films.reel.src} muted loop playsInline preload="none" aria-label={films.reel.label} className="absolute inset-0 size-full object-cover" />
      <button
        type="button"
        onClick={() => setWanted(!wanted)}
        aria-label={wanted ? "Pause showreel" : "Play showreel"}
        className="absolute bottom-3 right-3 inline-flex min-h-11 items-center gap-2 border border-ivory/40 bg-night/75 px-4 text-sm transition-colors duration-300 hover:border-gold hover:text-gold sm:bottom-4 sm:right-4"
      >
        {wanted ? "Pause" : "Play"}{wanted ? <Pause /> : <Play />}
      </button>
    </div>
  );
}

export function Films() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="films" aria-labelledby="films-title" className="section-y bg-night">
      <div className="shell">
        <SectionHead id="films-title" label={films.label} title={films.title}>{films.side}</SectionHead>
        <Reveal className="mt-12 lg:mt-16"><Showreel /></Reveal>
        <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {films.items.map((item, i) => (
            <li key={item.src}>
              <Reveal delay={i * 0.08}>
                <button type="button" aria-haspopup="dialog" onClick={() => setIndex(i)} className="group block w-full text-left">
                  <span className="relative block aspect-video overflow-hidden bg-navy">
                    <Image src={item.poster} alt="" fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 280px" className="object-cover transition-transform duration-[1.4s] ease-calm group-hover:scale-[1.04]" />
                    <span className="absolute bottom-0 right-0 flex items-center gap-2 bg-night/85 px-3 py-1.5 text-sm tabular-nums transition-colors duration-300 group-hover:bg-gold group-hover:text-night"><Play />{item.length}</span>
                  </span>
                  <span className="sr-only">Watch film: </span>
                  <span className="mt-4 block text-lg leading-snug">{item.title}</span>
                  <span className="mt-1 block text-[0.9375rem] text-ivory/75">{item.detail}</span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox slides={slides} index={index} onChange={setIndex} />
    </section>
  );
}
