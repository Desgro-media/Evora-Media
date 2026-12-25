"use client";
import { useEffect, useRef, useState } from "react";
import { useExperience } from "@/components/providers/Experience";
import { Close, Expand } from "@/components/ui/icons";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { TextReveal } from "@/components/ui/TextReveal";
import { site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

const { word, tags, items } = site.films;
type Item = (typeof items)[number];

function Lightbox({ item, onClose }: { item: Item | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { setLock } = useExperience();
  useEffect(() => {
    const d = ref.current!;
    if (item && !d.open) d.showModal(); // native focus trap and Esc
    setLock("lightbox", !!item);
    return () => setLock("lightbox", false);
  }, [item, setLock]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} data-cursor="dark" aria-label="Project film"
      className="m-auto w-[min(92vw,130dvh)] bg-transparent text-white">
      {item && (
        <>
          <button type="button" autoFocus onClick={() => ref.current?.close()} className="t-ui ml-auto flex min-h-11 items-center gap-2">Close <Close className="size-5" /></button>
          <video src={item.video} poster={item.poster} controls autoPlay loop playsInline className="aspect-video w-full bg-black" />
          <p className="t-ui mt-3">[ {item.meta} ]</p>
        </>
      )}
    </dialog>
  );
}

function Stat({ stat }: { stat: Item["stat"] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = String(stat.value);
  useGSAP(() => {
    if (typeof stat.value !== "number") return; // text such as a city does not count up
    const target = stat.value, decimals = String(target).split(".")[1]?.length ?? 0;
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const n = { v: 0 };
      gsap.to(n, {
        v: target, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        onStart: () => { ref.current!.textContent = (0).toFixed(decimals); },
        onUpdate: () => { ref.current!.textContent = n.v.toFixed(decimals); },
      });
    });
  });
  return (
    <div className="md:text-right">
      <p className="display text-[20vw] !leading-[0.8] whitespace-nowrap text-red md:text-[6.4vw]"><span ref={ref} className="tabular-nums">{text}</span>{stat.suffix}</p>
      <p className="t-ui mt-3">{stat.label}</p>
    </div>
  );
}

export function Films() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Item | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (c) => {
      const mobile = c.conditions!.mobile;
      gsap.from(".t-tag", { scale: 0, duration: 0.6, stagger: 0.12, delay: 0.5, ease: "back.out(1.5)", scrollTrigger: { trigger: ".t-word", start: "top 75%", once: true } });
      gsap.utils.toArray<HTMLElement>(".t-float").forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 9 : -9, rotation: i % 2 ? 1.5 : -1.5, duration: 1.9 + i * 0.35, repeat: -1, yoyo: true, ease: "power2.inOut", scrollTrigger: { trigger: ".t-word", toggleActions: "play pause resume pause" } });
      });
      gsap.utils.toArray<HTMLElement>(".t-card").forEach((el, i) => {
        gsap.from(el, { ...(mobile ? {} : { filter: "blur(12px)" }), rotation: i % 2 ? 2 : -2, scale: 0.96, opacity: 0, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 98%", end: "top 55%", scrub: true } });
      });
    });
  }, { scope: root });

  const spots = ["-top-[34%] left-[6%] -rotate-6 md:top-[2%] md:left-[8%]", "-top-[24%] right-[8%] rotate-3 md:top-[38%] md:right-auto md:left-[46%]", "-bottom-[26%] right-[12%] -rotate-3 md:bottom-[4%] md:right-[7%]"];

  return (
    <section ref={root} id="films" data-nav="light" className="overflow-x-clip bg-paper pt-[24vw] pb-[26vw] outline-none md:pt-[9vw] md:pb-[10vw]">
      <div className="t-word relative">
        <TextReveal as="h2" className="display text-center text-[23vw] !leading-[0.9] whitespace-nowrap">{word}</TextReveal>
        {tags.map((t, i) => (
          <span key={t} aria-hidden className={`absolute ${spots[i]}`}>
            <span className="t-float block"><span className="t-tag t-ui block rounded-btn bg-red px-3 py-1.5 whitespace-nowrap text-white">{t}</span></span>
          </span>
        ))}
      </div>
      <ul className="mt-[14vw] flex flex-col gap-6 px-side md:mt-[5vw] md:gap-[1.6vw]">
        {items.map((it, i) => (
          <li key={i}>
            <article className="t-card grid gap-7 border border-dashed border-ink/50 p-[4vw] md:grid-cols-[17vw_1fr_auto] md:items-stretch md:gap-[2.4vw] md:p-[1.6vw]">
              <button type="button" onClick={() => setOpen(it)} aria-label={`Play film: ${it.text}`} className="group relative aspect-square overflow-hidden bg-ink">
                <LoopVideo src={it.loop} poster={it.poster} className="size-full object-cover transition-transform duration-700 ease-out3 group-hover:scale-105" />
                <span className="absolute top-2 right-2 grid size-11 place-items-center rounded-btn bg-ink text-white transition-colors duration-300 group-hover:bg-red"><Expand className="size-5" /></span>
              </button>
              <div className="flex flex-col justify-between gap-7">
                <h3 className="display text-[7.4vw] !leading-[1.05] !tracking-normal md:max-w-[42vw] md:text-[2.5vw]">{it.text}</h3>
                <p className="t-ui">[ {it.meta} ]</p>
              </div>
              <div className="md:self-end"><Stat stat={it.stat} /></div>
            </article>
          </li>
        ))}
      </ul>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  );
}
