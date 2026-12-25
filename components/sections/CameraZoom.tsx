"use client";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { CameraBack } from "@/components/ui/CameraBack";
import { Headline, TextReveal } from "@/components/ui/TextReveal";
import { site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { useLive } from "@/lib/hooks";

const { featured, thumbs, headline, body, cta, screenLabel } = site.gallery;

/** LCD position as a share of the camera drawing, for each orientation. */
const LCD = {
  landscape: { left: 160 / 1200, top: 240 / 780, width: 680 / 1200, height: 440 / 780 },
  portrait: { left: 100 / 780, top: 160 / 1200, width: 440 / 780, height: 680 / 1200 },
};
const pct = (b: (typeof LCD)["landscape"]) =>
  Object.fromEntries(Object.entries(b).map(([k, v]) => [k, `${v * 100}%`])) as Record<keyof typeof b, string>;

function ThumbRow({ i, className }: { i: number; className: string }) {
  const shifted = [...thumbs.slice(i * 3), ...thumbs.slice(0, i * 3)];
  return (
    <div className="row overflow-visible">
      <div className={`marquee ${i % 2 ? "rev" : ""}`} style={{ ["--dur" as string]: `${64 + i * 9}s` }}>
        {[...shifted, ...shifted].map((p, k) => (
          <span key={k} className={`relative block shrink-0 ${className}`}>
            <Image src={p.src} alt="" fill sizes="256px" quality={60} className="object-cover" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Zoom({ portrait }: { portrait: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useLive(root);
  const lcd = portrait ? LCD.portrait : LCD.landscape;
  const closed = portrait ? "inset(50% 0% 50% 0%)" : "inset(0% 50% 0% 50%)";

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(portrait ? MQ.mobile : MQ.desktop, () => {
      const stage = q(".zoom-stage")[0], rig = q(".zoom-rig")[0], inside = q(".zoom-inside")[0];
      const m = { S: 1, dx: 0, dy: 0 };
      const state = { z: 0 };

      // The gallery is laid out at its final size and scaled down to sit exactly on the LCD.
      const measure = () => {
        const VW = stage.offsetWidth, VH = stage.offsetHeight;
        const w = rig.offsetWidth * lcd.width, h = rig.offsetHeight * lcd.height;
        const cx = rig.offsetLeft + rig.offsetWidth * lcd.left + w / 2, cy = rig.offsetTop + rig.offsetHeight * lcd.top + h / 2;
        m.S = Math.max(VW / w, VH / h) * 1.01;
        m.dx = VW / 2 - cx;
        m.dy = VH / 2 - cy;
        gsap.set(rig, { transformOrigin: `${(lcd.left + lcd.width / 2) * 100}% ${(lcd.top + lcd.height / 2) * 100}%` });
        gsap.set(inside, { width: w * m.S, height: h * m.S, left: cx - (w * m.S) / 2, top: cy - (h * m.S) / 2 });
      };
      const apply = () => {
        const s = Math.exp(Math.log(m.S) * state.z); // constant perceived zoom speed
        const t = m.S > 1 ? (s - 1) / (m.S - 1) : 1;
        gsap.set(rig, { x: m.dx * t, y: m.dy * t, scale: s });
        gsap.set(inside, { x: m.dx * t, y: m.dy * t, scale: s / m.S });
      };
      measure();
      apply();

      const nav = document.querySelector<HTMLElement>(".nav");
      let dark: boolean | null = null, live = false;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true,
          onRefresh: () => { measure(); apply(); },
          onUpdate: ({ progress: p }) => {
            const d = p > 0.52;
            if (d !== dark) {
              dark = d;
              root.current!.dataset.nav = d ? "dark" : "light";
              window.dispatchEvent(new Event("themechange"));
            }
            if (nav) nav.dataset.zoom = String(p > 0.36 && p < 0.76);
            const l = p > 0.3;
            if (l !== live) { live = l; if (l) loop.restart(true); else loop.pause(); }
          },
          onLeave: () => { if (nav) nav.dataset.zoom = "false"; },
          onLeaveBack: () => { if (nav) nav.dataset.zoom = "false"; },
        },
      });
      tl.from(q(".zoom-line"), { scale: 0.94, duration: 0.08 }, 0)
        // b) line art to realistic camera
        .fromTo(q(".zoom-real"), { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.08)
        .to(q(".zoom-line"), { opacity: 0, duration: 0.05 }, 0.2)
        .to(q(".zoom-label"), { opacity: 0, duration: 0.05 }, 0.2)
        // c) the white shutter splits open
        .fromTo(q(".zoom-inside"), { clipPath: closed }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.15, ease: "power2.inOut" }, 0.24)
        // d) through the screen
        .to(state, { z: 1, duration: 0.36, ease: "power2.inOut", onUpdate: apply }, 0.38)
        .to(stage, { backgroundColor: "#000", duration: 0.16 }, 0.46)
        .set(rig, { autoAlpha: 0 }, 0.75);
      // e) inside the gallery: rows also respond to scroll
      q(".row").forEach((el, k) => { tl.fromTo(el, { xPercent: k % 2 ? -8 : -2 }, { xPercent: k % 2 ? -2 : -8, duration: 0.7 }, 0.3); });
      tl.to({}, { duration: 0.001 }, 0.999);

      // Featured project, changing every 1.2s
      const cards = q(".feat"), labels = q(".feat-label"), tilt = q(".feat-tilt")[0];
      let i = 0, z = 1;
      gsap.set([cards, labels], { autoAlpha: 0 });
      gsap.set([cards[0], labels[0]], { autoAlpha: 1 });
      const next = () => {
        const prev = i;
        i = (i + 1) % cards.length;
        gsap.set(cards[i], { autoAlpha: 1, zIndex: ++z });
        gsap.fromTo(cards[i], { clipPath: closed }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power4.inOut", onComplete: () => { gsap.set(cards[prev], { autoAlpha: 0 }); } });
        gsap.fromTo(cards[i].firstElementChild, { scale: 1.25 }, { scale: 1, duration: 0.9, ease: "power3.out" });
        gsap.set(labels[prev], { autoAlpha: 0 });
        gsap.fromTo(labels[i], { autoAlpha: 1, yPercent: 100 }, { yPercent: 0, duration: 0.45, ease: "power3.out" });
        const side = i % 2 ? 1 : -1;
        gsap.to(tilt, { rotationY: side * (portrait ? 5 : 9), rotationX: 3, rotationZ: side * 1.2, duration: 1.1, ease: "power2.inOut" });
      };
      gsap.set(tilt, { rotationY: portrait ? -5 : -9, rotationX: 3, rotationZ: -1.2 });
      const loop = gsap.timeline({ paused: true, repeat: -1 }).to({}, { duration: 1.2, onComplete: next });

      let off = () => {};
      if (!portrait) {
        const fx = gsap.quickTo(q(".feat-par"), "x", { duration: 0.8, ease: "power3.out" });
        const fy = gsap.quickTo(q(".feat-par"), "y", { duration: 0.8, ease: "power3.out" });
        const bx = gsap.quickTo(q(".rows-par"), "x", { duration: 1.2, ease: "power3.out" });
        const by = gsap.quickTo(q(".rows-par"), "y", { duration: 1.2, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
          fx(x * 40); fy(y * 30); bx(x * -30); by(y * -20);
        };
        root.current!.addEventListener("pointermove", move, { passive: true });
        off = () => root.current?.removeEventListener("pointermove", move);
      }
      const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) loop.pause(); else if (live) loop.play(); });
      io.observe(root.current!);
      return () => { off(); io.disconnect(); loop.kill(); if (nav) nav.dataset.zoom = "false"; };
    });
  }, { scope: root });

  const media = (
    <div className="relative size-full">
      {featured.map((f, i) => (
        <div key={f.name} className={`feat absolute inset-0 overflow-hidden ${i ? "invisible" : ""}`}>
          <Image src={f.image.src} alt="" fill sizes={portrait ? "76vw" : "32vw"} className="object-cover" />
        </div>
      ))}
    </div>
  );
  const corners = "[&>i]:size-4";

  return (
    <div ref={root} data-nav="light" className={`relative h-[380dvh] motion-reduce:hidden ${portrait ? "md:hidden" : "max-md:hidden"}`}>
      <div className="zoom-stage sticky top-0 h-dvh overflow-hidden bg-paper">
        <div className="zoom-rig absolute" style={portrait
          ? { width: "min(80vw,50dvh)", aspectRatio: "780/1200", left: "calc(50% - min(40vw,25dvh))", top: "calc(53% - min(61.5vw,38.5dvh))" }
          : { width: "min(62vw,118dvh)", aspectRatio: "1200/780", left: "calc(50% - min(31vw,59dvh))", top: "calc(53% - min(20.15vw,38.35dvh))" }}>
          <div className="zoom-line absolute inset-0"><CameraBack portrait={portrait} /></div>
          <Image src={portrait ? "/media/camera-back-portrait.webp" : "/media/camera-back.webp"} alt="" fill unoptimized className="zoom-real opacity-0" />
          <div className="absolute grid place-items-center bg-white" style={pct(lcd)}>
            <p className="zoom-label display flex items-center gap-[0.4em] text-[6vw] text-black md:text-[2.6vw]">
              {screenLabel}<span className="size-[0.35em] rounded-full bg-red" />
            </p>
          </div>
        </div>

        <div className="zoom-inside absolute overflow-hidden bg-black text-white [clip-path:inset(50%)]" aria-hidden>
          <div className="absolute top-1/2 left-1/2 h-dvh w-screen -translate-x-1/2 -translate-y-1/2">
            {portrait ? (
              <div className="flex h-full flex-col justify-between py-[3dvh] pt-[84px]">
                <div className="opacity-50"><ThumbRow i={0} className="mr-2 h-[12dvh] w-[18dvh]" /></div>
                <div className="px-side [perspective:900px]">
                  <div className="feat-tilt mx-auto w-[min(76vw,42dvh)] [transform-style:preserve-3d]">
                    <div className={`brk !block p-2.5! ${corners}`}><div className="aspect-[4/5]">{media}</div><i /><i /><i /><i /></div>
                  </div>
                  <div className="relative mt-4 h-14 overflow-hidden">
                    {featured.map((f, i) => (
                      <div key={f.name} className={`feat-label absolute inset-0 text-center ${i ? "invisible" : ""}`}>
                        <p className="display text-[7vw]">{f.name}</p><p className="t-ui mt-1 opacity-70">{f.category}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="opacity-50"><ThumbRow i={1} className="mr-2 h-[12dvh] w-[18dvh]" /></div>
              </div>
            ) : (
              <>
                <div className="rows-par absolute inset-[-2vw] flex flex-col justify-between opacity-35 [&_img]:blur-[3px]">
                  {[0, 1, 2, 3].map((i) => <ThumbRow key={i} i={i} className="mr-[1.2vw] h-[25dvh] w-[19vw] overflow-hidden" />)}
                </div>
                <div className="absolute inset-0 grid place-items-center [perspective:1200px]">
                  <div className="feat-par">
                    <div className="feat-tilt [transform-style:preserve-3d]">
                      <div className={`brk !block p-4! ${corners}`}><div className="h-[min(58dvh,44vw)] w-[min(32vw,60dvh)]">{media}</div><i /><i /><i /><i /></div>
                      <div className="relative mt-3 h-[2em] overflow-hidden text-[max(14px,1.3vw)]">
                        {featured.map((f, i) => (
                          <p key={f.name} className={`feat-label absolute inset-0 flex justify-between font-medium uppercase ${i ? "invisible" : ""}`}>
                            <span><span className="text-red">&gt;</span> {f.name}</span><span className="opacity-60">{f.category}</span>
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CameraZoom() {
  return (
    <section id="gallery" aria-label="Gallery" className="outline-none">
      <Zoom portrait={false} />
      <Zoom portrait />
      {/* The scroll sequence is decorative, so its projects are also listed here. Visible with reduced motion. */}
      <ul data-nav="dark" className="sr-only motion-reduce:not-sr-only motion-reduce:grid! motion-reduce:grid-cols-2 motion-reduce:gap-4 motion-reduce:bg-black! motion-reduce:px-side! motion-reduce:py-24! motion-reduce:text-white md:motion-reduce:grid-cols-3">
        {featured.map((f) => (
          <li key={f.name}>
            <span className="relative hidden aspect-[4/5] motion-reduce:block"><Image src={f.image.src} alt={f.image.alt} fill sizes="(min-width:768px) 30vw, 45vw" className="object-cover" /></span>
            <span className="t-ui mt-2 block">&gt; {f.name}, {f.category}</span>
          </li>
        ))}
      </ul>
      <div data-nav="dark" className="bg-linear-to-b from-black to-ink px-side pt-[24vw] pb-[26vw] text-white md:pt-[11vw] md:pb-[12vw]">
        <TextReveal as="h2" className="display t-title"><Headline lines={headline} /></TextReveal>
        <div className="mt-10 flex flex-col items-start gap-8 md:mt-[2vw] md:ml-auto md:w-[28vw]">
          <TextReveal>{body}</TextReveal>
          <Button href={cta.href}>{cta.label}</Button>
        </div>
      </div>
    </section>
  );
}
