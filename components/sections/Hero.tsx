"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useExperience } from "@/components/providers/Experience";
import { SmartLink } from "@/components/ui/SmartLink";
import { site } from "@/data/site";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useInView } from "@/lib/hooks";

const { title, intro, video, strip } = site.hero;

/** Rendered twice (white over the video, ink on the page) at the same viewport position. */
function Title({ as: Tag, className }: { as: "h1" | "p"; className: string }) {
  return (
    <Tag aria-hidden={Tag === "p" || undefined} className={`stack display t-h1 px-side pt-[88px] md:pt-[max(84px,6.6vw)] ${className}`}>
      {title.map((line, i) => (
        <span key={line} className="word-mask block overflow-hidden">
          <span className="hero-word block w-fit">{line}{i === title.length - 1 && <span className="stop" aria-hidden />}</span>
        </span>
      ))}
    </Tag>
  );
}

function PhotoStrip() {
  const root = useRef<HTMLUListElement>(null);
  const visible = useRef(false);
  useInView(root, (v) => { visible.current = v; });

  useGSAP(() => {
    const items = gsap.utils.toArray<HTMLElement>("li", root.current);
    let W = 0, ratio = 1, count = 0, shift = 0;
    /**
     * Sizes follow a geometric series, so each photo is a constant factor larger than its left
     * neighbour. The gap stays in proportion while photos move, and the loop has no visible seam.
     */
    const measure = () => {
      const h = items[0].offsetHeight, w = items[0].offsetWidth;
      W = root.current!.offsetWidth;
      const small = 0.25; // 12vh on the left, 48vh on the right
      ratio = 1 + (w * small * 1.1 * (1 / small - 1)) / W;
      count = Math.log(1 / small) / Math.log(ratio);
      items.forEach((el, i) => { el.style.display = i < Math.ceil(count) + 4 ? "" : "none"; });
      return h;
    };
    const place = () => {
      const n = Math.min(items.length, Math.ceil(count) + 4);
      for (let i = 0; i < n; i++) {
        const u = ((((i + shift) % n) + n) % n) - 3;
        const grow = Math.pow(ratio, u);
        items[i].style.transform = `translate3d(${((W / 3) * (grow - 1)).toFixed(2)}px,0,0) scale(${(0.25 * grow).toFixed(4)})`;
      }
    };
    measure();
    place();
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      let boost = 0;
      const st = ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onUpdate: (s) => { boost = Math.min(5, Math.abs(s.getVelocity()) / 500); } });
      const tick = (_: number, dt: number) => {
        if (!visible.current) return;
        shift += (Math.min(dt, 50) / 1000) * (0.32 + boost);
        boost *= 0.93;
        place();
      };
      gsap.ticker.add(tick);
      return () => { gsap.ticker.remove(tick); st.kill(); };
    });
    const ro = new ResizeObserver(() => { measure(); place(); });
    ro.observe(root.current!);
    return () => ro.disconnect();
  }, { scope: root });

  // Doubled so wide screens always have enough photos to fill the row
  return (
    <ul ref={root} aria-hidden className="absolute inset-x-0 bottom-0 h-[38dvh] overflow-hidden md:h-[48dvh]">
      {[...strip, ...strip].map((p, i) => (
        <li key={i} className="absolute bottom-0 left-0 aspect-[3/4] h-full origin-bottom-left will-change-transform">
          <Image src={p.src} alt="" fill sizes="(min-width:768px) 36dvh, 29dvh" className="object-cover" />
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  const { entered } = useExperience();
  const root = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const inView = useRef(true);

  const sync = () => {
    const v = vid.current;
    if (!v) return;
    if (inView.current && document.documentElement.dataset.entered !== undefined && !matchMedia(MQ.reduced).matches) {
      if (!v.src) v.src = innerWidth < 768 ? video.mobile : video.desktop;
      v.play().catch(() => {});
    } else v.pause();
  };
  useInView(root, (v) => { inView.current = v; sync(); });
  useEffect(sync, [entered]);

  useGSAP(() => {
    if (!entered) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      root.current!.querySelectorAll("[data-title]").forEach((t) =>
        gsap.from(t.querySelectorAll(".hero-word"), { yPercent: 115, duration: 1, stagger: 0.09, ease: "power3.out" }));
      gsap.from(".hero-meta", { y: 24, opacity: 0, duration: 0.9, stagger: 0.08, delay: 0.35, ease: "power3.out" });
      gsap.to(".hero-dot", { y: 10, duration: 0.8, repeat: -1, yoyo: true, ease: "power2.inOut" });
    });
  }, { scope: root, dependencies: [entered] });

  return (
    <section ref={root} id="home" data-nav="light" className="relative h-[200dvh] bg-paper outline-none">
      {/*
        The white copy is position:fixed inside a clip-path box. The video's own edge clips it,
        so the colour change stays on that edge even when mobile scrolls off the main thread.
      */}
      <div data-nav="dark" className="absolute inset-x-0 top-0 z-20 h-dvh bg-ink text-white [clip-path:inset(0)]">
        <picture className="absolute inset-0">
          <source media="(max-width: 767.98px)" srcSet={video.posterMobile} />
          <img src={video.poster} alt="" fetchPriority="high" className="size-full object-cover" />
        </picture>
        <video ref={vid} muted loop playsInline preload="none" aria-hidden tabIndex={-1} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div data-title className="pointer-events-none fixed inset-x-0 top-0"><Title as="h1" className="" /></div>
        <div className="absolute inset-x-0 bottom-0 grid grid-cols-[auto_1fr] items-end gap-6 px-side pb-7 md:grid-cols-3 md:pb-[2.4vw]">
          <SmartLink href="#statement" aria-label="Scroll down" className="hero-meta grid h-14 w-11 place-items-center">
            <span className="flex h-11 w-6 justify-center rounded-full border border-white pt-2"><span className="hero-dot h-2 w-0.5 bg-white" /></span>
          </SmartLink>
          <p className="hero-meta t-ui text-center max-md:order-3 max-md:col-span-2 max-md:text-left">{site.brand.tagline}</p>
          <p className="hero-meta max-w-[26ch] justify-self-end max-md:text-sm md:max-w-[24vw]">{intro}</p>
        </div>
      </div>
      <div data-title className="pointer-events-none sticky top-0 z-10 h-dvh"><Title as="p" className="text-ink" /></div>
      <div className="absolute inset-x-0 bottom-0 h-dvh"><PhotoStrip /></div>
    </section>
  );
}
