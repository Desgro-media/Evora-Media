"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Headline, TextReveal } from "@/components/ui/TextReveal";
import { site } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";

const { items, headline, cta } = site.projects;
const TICKS = 61;

/**
 * Every photo is laid out at its open size. The narrow state is only a clip-path plus an x offset,
 * so expanding never triggers layout. weights[i] goes from 0 (narrow) to 1 (open).
 */
export function Projects() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const api = useRef({ go: (_i: number, _pointerX?: number) => {} });

  useGSAP((_, contextSafe) => {
    const row = root.current!.querySelector<HTMLElement>(".proj-row")!;
    const cards = gsap.utils.toArray<HTMLElement>(".proj", row);
    const grays = gsap.utils.toArray<HTMLElement>(".proj-gray", row);
    const caps = gsap.utils.toArray<HTMLElement>(".proj-cap", row);
    const needle = root.current!.querySelector<HTMLElement>(".needle")!;
    // A plain object: GSAP would read an array as a list of targets
    const w: Record<number, number> = Object.fromEntries(cards.map((_, i) => [i, i ? 0 : 1]));
    const state = { off: 0 };
    const d = { open: 0, slim: 0, gap: 0, pad: 0, view: 0, short: 0, ruler: 0, mobile: false };
    let current = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      d.mobile = innerWidth < 768;
      d.view = row.clientWidth;
      d.open = cards[0].offsetWidth;
      d.slim = d.view * (d.mobile ? 0.3 : 0.15);
      d.gap = d.view * (d.mobile ? 0.02 : 0.008);
      d.pad = d.view * (d.mobile ? 0.06 : 0.04);
      d.short = 22; // percent trimmed from the top of a narrow photo
      d.ruler = needle.parentElement!.clientWidth;
    };
    const widthAt = (k: number) => d.slim + (d.open - d.slim) * k;
    const render = () => {
      let x = d.pad + state.off, sum = 0, pos = 0;
      cards.forEach((c, i) => {
        const width = widthAt(w[i]), side = (d.open - width) / 2;
        c.style.transform = `translate3d(${(x - side).toFixed(2)}px,0,0)`;
        c.style.clipPath = `inset(${(d.short * (1 - w[i])).toFixed(2)}% ${side.toFixed(2)}px 0px ${side.toFixed(2)}px)`;
        grays[i].style.opacity = String(1 - w[i]);
        caps[i].style.opacity = String(Math.max(0, w[i] * 3 - 2));
        x += width + d.gap;
        sum += w[i];
        pos += w[i] * i;
      });
      needle.style.transform = `translate3d(${((pos / (sum || 1) / (cards.length - 1)) * d.ruler).toFixed(2)}px,0,0)`;
    };
    /** Row offset once card i is fully open. On hover the open card is kept under the pointer. */
    const offsetFor = (i: number, px?: number) => {
      if (d.mobile) return (d.view - d.open) / 2 - d.pad - i * (d.slim + d.gap);
      const total = d.pad * 2 + d.open + (cards.length - 1) * (d.slim + d.gap);
      const min = Math.min(0, d.view - total);
      let off = (min * i) / (cards.length - 1);
      if (px !== undefined) {
        const left = d.pad + i * (d.slim + d.gap), m = d.view * 0.02;
        off = gsap.utils.clamp(px + m - left - d.open, px - m - left, off);
      }
      return gsap.utils.clamp(min, 0, off);
    };
    const go = contextSafe!((i: number, px?: number) => {
      i = gsap.utils.clamp(0, cards.length - 1, i);
      current = i;
      setActive(i);
      const duration = reduced ? 0 : 0.8;
      gsap.to(w, { ...Object.fromEntries(cards.map((_, k) => [k, k === i ? 1 : 0])), duration, ease: "power3.out", overwrite: true });
      gsap.to(state, { off: offsetFor(i, px), duration, ease: "power3.out", overwrite: true, onUpdate: render, onComplete: render });
    });
    api.current.go = go;

    // Swipe: the strip follows the finger and snaps to the nearest photo
    let startX = 0, startY = 0, startI = 0, drag = false, down = false, pos = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !d.mobile) return;
      down = true; drag = false; startX = e.clientX; startY = e.clientY; startI = pos = current;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!drag) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - startY)) return;
        drag = true;
        row.setPointerCapture(e.pointerId);
        gsap.killTweensOf([w, state]);
      }
      pos = gsap.utils.clamp(-0.15, cards.length - 0.85, startI - dx / (d.view * 0.5));
      cards.forEach((_, i) => { w[i] = Math.max(0, 1 - Math.abs(i - pos)); });
      state.off = d.mobile ? offsetFor(0) - pos * (d.slim + d.gap) : gsap.utils.interpolate(offsetFor(Math.max(0, Math.floor(pos))), offsetFor(Math.min(cards.length - 1, Math.ceil(pos))), pos - Math.floor(pos));
      render();
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      if (!drag) return;
      const dx = e.clientX - startX;
      go(Math.abs(dx) > d.view * 0.12 && Math.round(pos) === startI ? startI - Math.sign(dx) : Math.round(pos));
      setTimeout(() => { drag = false; }); // swallow the click that follows a drag
    };
    // pointermove rather than pointerenter: photos sliding under a still mouse must not trigger
    const onHover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || d.mobile || (!e.movementX && !e.movementY)) return;
      const card = (e.target as Element).closest(".proj");
      const i = card ? cards.indexOf(card as HTMLElement) : -1;
      if (i >= 0 && i !== current) go(i, e.clientX - row.getBoundingClientRect().left);
    };
    const onClick = (e: MouseEvent) => { if (drag) { e.preventDefault(); e.stopPropagation(); } };
    row.addEventListener("pointerdown", onDown);
    row.addEventListener("pointermove", onMove);
    row.addEventListener("pointermove", onHover);
    row.addEventListener("pointerup", onUp);
    row.addEventListener("pointercancel", onUp);
    row.addEventListener("click", onClick, true);

    const ro = new ResizeObserver(() => { measure(); state.off = offsetFor(current); render(); });
    ro.observe(row);
    return () => {
      ro.disconnect();
      row.removeEventListener("pointerdown", onDown);
      row.removeEventListener("pointermove", onMove);
      row.removeEventListener("pointermove", onHover);
      row.removeEventListener("pointerup", onUp);
      row.removeEventListener("pointercancel", onUp);
      row.removeEventListener("click", onClick, true);
    };
  }, { scope: root });

  return (
    <section ref={root} id="projects" data-nav="light" className="flex min-h-dvh flex-col justify-between gap-8 bg-paper pt-24 pb-10 outline-none md:h-dvh md:pt-[max(84px,6.4vw)] md:pb-[2.6vw]">
      <div role="group" aria-label="Projects" className="proj-row relative h-[56dvh] touch-pan-y overflow-hidden select-none md:h-auto md:flex-1"
        onKeyDown={(e) => {
          const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!step) return;
          e.preventDefault();
          const n = Math.max(0, Math.min(items.length - 1, active + step));
          root.current?.querySelectorAll<HTMLElement>(".proj")[n]?.focus({ preventScroll: true });
        }}>
        {items.map((p, i) => (
          <button key={i} type="button" aria-pressed={active === i} aria-label={`${p.name}, ${p.category}`}
            onClick={() => api.current.go(i)}
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) { e.currentTarget.parentElement!.scrollLeft = 0; api.current.go(i); } }}
            className="proj absolute inset-y-0 left-0 w-[70vw] overflow-hidden text-left will-change-transform focus-visible:-outline-offset-4 md:w-[38vw]">
            <Image src={p.image.src} alt={p.image.alt} fill draggable={false} sizes="(min-width:768px) 38vw, 70vw" className="object-cover" />
            <Image src={p.image.src} alt="" fill draggable={false} sizes="(min-width:768px) 38vw, 70vw" className="proj-gray object-cover grayscale" />
            <span className="proj-cap t-ui absolute bottom-4 left-4 mr-4 flex flex-wrap gap-x-3 rounded-btn bg-ink px-3 py-2 text-white">
              <span>&gt; {p.name}</span><span className="opacity-60">{p.category}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-8 px-side md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-[2.5vw]">
          <TextReveal as="h2" start="top 98%" className="display text-[13vw] md:text-[4vw]"><Headline lines={[headline]} /></TextReveal>
          <Button href={cta.href} variant="outline">{cta.label}</Button>
        </div>
        <div className="w-full md:w-[34vw]">
          <p className="t-ui mb-3 flex justify-between" aria-live="polite"><span>[ {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} ]</span><span>{items[active].name}</span></p>
          <div aria-hidden className="relative flex h-9 items-end justify-between">
            {Array.from({ length: TICKS }, (_, i) => <span key={i} className={`w-px bg-ink ${i % 10 ? (i % 5 ? "h-2 opacity-40" : "h-3.5 opacity-60") : "h-5"}`} />)}
            <span className="needle absolute bottom-0 left-0 h-9 w-0.5 bg-red"><span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 bg-red" /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
