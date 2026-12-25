"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Actions";
import { ArrowDown, ArrowUpRight, Pause, Play } from "@/components/ui/icons";
import { Title } from "@/components/ui/Title";
import { hero } from "@/data/content";

const slides = hero.slides;

/** Opening slideshow. The gold line under the current project is the timer: when it is full, the next one appears. */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [mounted, setMounted] = useState(() => new Set([0]));
  const [choice, setChoice] = useState<boolean>();
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(true);
  const playing = choice ?? !reduced;
  const running = playing && inView;

  const load = (i: number) => setMounted((seen) => (seen.has(i) ? seen : new Set(seen).add(i)));
  const show = (i: number) => {
    if (i === index) return;
    load(i);
    setPrevious(index);
    setIndex(i);
  };

  useEffect(() => {
    setReduced(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  // Fetch the next picture shortly after the current one appears, so it is ready in time.
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => load((index + 1) % slides.length), 700);
    return () => clearTimeout(timer);
  }, [index, running]);

  const current = slides[index];
  const caption = (
    <>
      <span className="block font-medium">{current.title}</span>
      <span className="block text-sm text-ivory/75">{current.detail}</span>
    </>
  );

  return (
    <section ref={root} id="top" data-hide-float className="relative isolate flex min-h-[min(100svh,54rem)] flex-col overflow-hidden lg:min-h-[clamp(35rem,calc(100svh-4.75rem),58rem)]">
      <div className="absolute inset-0 -z-10 bg-night">
        {/* On phones the picture sits in the upper part so the whole stand stays recognisable. */}
        <div className="absolute inset-x-0 top-0 h-[62%] overflow-hidden lg:h-full">
          {slides.map((slide, i) => {
            if (!mounted.has(i)) return null;
            const active = i === index;
            // The new picture fades in over the old one, so the hero never dips to black.
            return (
              <div key={slide.title} aria-hidden={!active} className={`absolute inset-0 bg-night ${active ? `z-2 opacity-100 ${previous === null ? "" : "transition-opacity duration-1000 ease-calm"}` : i === previous ? "z-1" : "opacity-0"}`}>
                <div className={`absolute inset-0 ${slide.side ? "hero-side" : ""} ${active || i === previous ? "drift" : ""}`} data-paused={choice === undefined ? undefined : !choice}>
                  <Image
                    src={slide.image.src}
                    alt={slide.image.alt}
                    fill
                    sizes={slide.side ? "(max-width: 767px) 130vw, 75vw" : "(max-width: 767px) 130vw, 100vw"}
                    preload={i === 0}
                    loading={i === 0 ? undefined : "eager"}
                    fetchPriority={i === 0 ? "high" : "low"}
                    style={{ objectPosition: slide.position }}
                    className="object-cover"
                  />
                </div>
              </div>
            );
          })}
          <div aria-hidden className="absolute inset-0 z-3 bg-linear-to-t from-night via-night/50 via-35% to-transparent lg:hidden" />
        </div>
        <div aria-hidden className="absolute inset-0 z-3 hidden bg-linear-to-r from-night via-night/65 via-45% to-night/5 lg:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-3 hidden h-2/5 bg-linear-to-t from-night to-transparent lg:block" />
        <div aria-hidden className="absolute inset-x-0 top-0 z-3 h-40 bg-linear-to-b from-night/85 to-transparent" />
      </div>

      <div className="shell flex flex-1 flex-col justify-end pb-7 pt-28 lg:justify-center lg:pb-6">
        <p className="eyebrow flex animate-rise items-center gap-4 text-gold"><span aria-hidden className="h-px w-8 bg-gold" />{hero.label}</p>
        <Title as="h1" size="hero" lines={hero.title} className="mt-5" />
        <p className="mt-5 max-w-md animate-rise text-base text-ivory/90 [animation-delay:300ms] sm:text-lg">
          {hero.text.map((line) => <span key={line} className="block">{line} </span>)}
        </p>
        <div className="mt-8 flex animate-rise flex-col gap-x-8 gap-y-2 [animation-delay:400ms] sm:flex-row sm:items-center">
          <ButtonLink href={hero.cta.href} className="w-full max-sm:gap-3 max-sm:px-4 sm:w-auto">{hero.cta.label}</ButtonLink>
          <a href={hero.explore.href} className="eyebrow group inline-flex min-h-11 items-center gap-3 transition-colors duration-300 hover:text-gold">
            {hero.explore.label}
            <ArrowDown className="size-4 text-gold transition-transform duration-500 ease-calm group-hover:translate-y-1" />
          </a>
        </div>
      </div>

      <div role="group" aria-label="Project slideshow" className="shell pb-5 lg:pb-7">
        <div className="flex items-end justify-between gap-6 lg:items-center">
          <div className="lg:hidden" aria-live={playing ? "off" : "polite"}>
            {current.href ? <Link href={current.href} className="block">{caption}</Link> : <p>{caption}</p>}
          </div>
          <ul className="eyebrow hidden gap-x-3 text-ivory/85 lg:flex">
            {hero.markets.map((market, i) => <li key={market} className="flex gap-3">{i > 0 && <span aria-hidden>·</span>}{market}</li>)}
          </ul>
          <div className="flex items-center gap-7">
          {current.href && (
            <Link href={current.href} className="group hidden min-h-11 items-center gap-2 text-[0.9375rem] font-medium transition-colors duration-300 hover:text-gold lg:inline-flex">
              View this project<ArrowUpRight className="size-4 text-gold transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          )}
          <button type="button" onClick={() => setChoice(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-ivory/40 bg-night/60 px-4 text-sm transition-colors duration-300 hover:border-gold hover:text-gold">
            {playing ? "Pause" : "Play"}{playing ? <Pause /> : <Play />}
          </button>
          </div>
        </div>

        <ol className="mt-1 grid grid-cols-6 gap-x-2 lg:mt-4 lg:gap-x-8">
          {slides.map((slide, i) => (
            <li key={slide.title}>
              <button
                type="button"
                onClick={() => show(i)}
                onPointerEnter={() => load(i)}
                onFocus={() => load(i)}
                aria-current={i === index || undefined}
                className="group flex min-h-11 w-full flex-col justify-start text-left lg:min-h-16"
              >
                <span className="relative block h-0.5 bg-ivory/30 transition-colors duration-300 group-hover:bg-ivory/60 max-lg:translate-y-5">
                  {i === index && (
                    <span
                      key={index}
                      className="hero-timer absolute inset-0 origin-left bg-gold"
                      style={{ animationPlayState: running ? "running" : "paused" }}
                      data-still={!playing || undefined}
                      onAnimationEnd={() => show((index + 1) % slides.length)}
                    />
                  )}
                </span>
                <span className="sr-only lg:hidden">{slide.title}</span>
                <span className={`mt-3 hidden text-[0.9375rem] leading-snug transition-colors duration-500 lg:block ${i === index ? "text-ivory" : "text-ivory/70 group-hover:text-ivory"}`}>{slide.title}</span>
                <span className="mt-0.5 hidden text-[0.8125rem] leading-snug text-ivory/70 xl:block">{slide.detail}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
