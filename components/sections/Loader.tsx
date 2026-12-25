"use client";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { useExperience } from "@/components/providers/Experience";
import { Brackets } from "@/components/ui/Brackets";
import { Roll } from "@/components/ui/Button";
import { site } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";

/** Camera seen from above. Every shape has pathLength 1 so one CSS rule draws them all. */
const ribs = Array.from({ length: 17 }, (_, i) => 410 + i * 15);
const ticks = Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2);

function CameraTop() {
  let n = 0;
  const d = () => ({ pathLength: 1, style: { "--i": n++ * 0.45 } as CSSProperties });
  const f = (v: number) => v.toFixed(1);
  return (
    <svg viewBox="0 0 1000 600" className="block w-full" aria-hidden>
      <g className="draw" fill="none" stroke="#fff" strokeWidth="2">
        <path {...d()} d="M100 100H900Q940 100 940 140V270Q940 310 900 310H330Q318 310 316 325L308 382Q302 415 268 415H112Q70 415 66 375L60 140Q60 100 100 100Z" />
        <path {...d()} d="M108 114H892Q926 114 926 146V262Q926 296 892 296H316Q304 296 302 311L294 374Q290 401 262 401H118Q83 401 80 369L74 146Q74 114 108 114Z" opacity=".45" />
        <path {...d()} d="M420 310V162Q420 140 442 140H618Q640 140 640 162V310" />
        <path {...d()} d="M460 72H600V100H460Z" />
        <path {...d()} d="M474 72V60H586V72" />
        <path {...d()} d="M480 152H580V218H480Z" />
        <path {...d()} d="M492 152V206H568V152" />
        <circle {...d()} cx="830" cy="205" r="64" />
        <circle {...d()} cx="830" cy="205" r="46" />
        {ticks.map((a) => <path key={a} {...d()} d={`M${f(830 + Math.cos(a) * 52)} ${f(205 + Math.sin(a) * 52)}L${f(830 + Math.cos(a) * 59)} ${f(205 + Math.sin(a) * 59)}`} />)}
        <circle {...d()} cx="712" cy="170" r="28" />
        <circle {...d()} cx="712" cy="170" r="18" />
        <path {...d()} d="M692 236H734V262H692Z" />
        <path {...d()} d="M340 150H384V178H340Z" />
        <path {...d()} d="M60 160H36V220H62M940 160H964V220H940" />
        <path {...d()} d="M390 310H670V336H390Z" />
        <path {...d()} d="M404 336H656V412H404Z" />
        <path {...d()} d="M394 412H666V476H394Z" />
        {ribs.map((x) => <path key={x} {...d()} d={`M${x} 420V468`} />)}
        <path {...d()} d="M408 476H652V524H408Z" />
        <path {...d()} d="M398 524H662L676 568H384Z" />
        <path {...d()} d="M524 344V360M480 344V354M568 344V354" />
        <path {...d()} d="M404 386H656" />
      </g>
      <g className="fade-late">
        <image href={site.brand.logo} x="494" y="234" width="72" height="41" />
        <text x="530" y="302" textAnchor="middle" fill="#fff" fontSize="24" className="display">{site.brand.short}</text>
        <rect x="524" y="368" width="12" height="12" fill="#FF0033" />
      </g>
    </svg>
  );
}

export function Loader() {
  const { entered, finishEnter, setSound } = useExperience();
  const root = useRef<HTMLDivElement>(null);
  const [going, setGoing] = useState(false);
  const { contextSafe } = useGSAP({ scope: root });

  const enter = contextSafe((withSound: boolean) => {
    if (going) return;
    setGoing(true);
    setSound(withSound);
    const flashes = gsap.utils.toArray<HTMLElement>(".flash");
    const tl = gsap.timeline({ onComplete: finishEnter });
    tl.to(".loader-ui", { opacity: 0, duration: 0.25, ease: "power2.inOut" })
      .set(".stage", { autoAlpha: 1 }, 0.1)
      .fromTo(".stage", { clipPath: "inset(50% 50% 50% 50%)" }, { clipPath: "inset(27% 33% 27% 33%)", duration: 0.45, ease: "power3.out" }, 0.1);
    flashes.forEach((el, i) => {
      const at = 0.1 + i * 0.17;
      tl.set(el, { autoAlpha: 1 }, at).fromTo(el, { filter: "blur(12px)", scale: 1.12 }, { filter: "blur(0px)", scale: 1, duration: 0.17, ease: "power3.out" }, at);
    });
    const end = 0.1 + flashes.length * 0.17;
    tl.set(".poster", { autoAlpha: 1 }, end)
      .fromTo(".poster", { scale: 1.15 }, { scale: 1, duration: 0.8, ease: "power4.inOut" }, end)
      .to(".stage", { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power4.inOut" }, end + 0.02);
  });

  if (entered) return null;
  return (
    <div ref={root} role="dialog" aria-modal aria-label={`Enter the ${site.brand.name} site`} data-cursor="dark" className="loader fixed inset-0 z-[70] overflow-hidden bg-ink text-white">
      <div className="loader-ui flex h-full flex-col items-center justify-center px-side">
        <div className="relative w-full max-w-[min(1000px,92dvh)] md:w-[62vw] md:-translate-y-[5dvh]">
          <CameraTop />
          {/* Shutter button, centred on the grip at 18.8% / 51.5% of the drawing */}
          <button type="button" onClick={() => enter(false)} aria-label="Click to enter without sound" className="fade-late group absolute top-[51.5%] left-[18.8%] aspect-square w-[19%] min-w-20 -translate-x-1/2 -translate-y-1/2 rounded-full">
            <span className="absolute inset-0 rounded-full bg-ink" />
            <svg viewBox="0 0 200 200" className="absolute inset-0 animate-[spin_12s_linear_infinite] group-hover:[animation-duration:6s]" aria-hidden>
              <defs><path id="ring" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" /></defs>
              <text fill="#fff" fontSize="23" fontWeight="500" className="uppercase">
                <textPath href="#ring" textLength="466" lengthAdjust="spacing">{`${site.loader.ring} • ${site.loader.ring} • `}</textPath>
              </text>
            </svg>
            <span className="absolute inset-[30%] animate-[pulse-ring_1.6s_ease-out_infinite] rounded-full bg-red" />
            <span className="absolute inset-[29%] rounded-full bg-red transition-transform duration-300 group-hover:scale-110 group-active:scale-90" />
          </button>
        </div>
        <div className="fade-late absolute bottom-[max(6dvh,28px)] flex flex-col items-center gap-2">
          <Brackets>
            <button type="button" onClick={() => enter(true)} className="t-ui min-h-12 rounded-full bg-white px-8 text-ink"><Roll>{site.loader.withAudio}</Roll></button>
          </Brackets>
          <button type="button" onClick={() => enter(false)} className="t-ui min-h-11 px-4 opacity-70 transition-opacity hover:opacity-100">[ {site.loader.withoutAudio} ]</button>
        </div>
      </div>
      <div className="stage invisible absolute inset-0" aria-hidden>
        {site.loader.flashes.map((p) => (
          <div key={p.src} className="flash invisible absolute inset-[26%_32%]">
            <Image src={p.src} alt="" fill sizes="(min-width:768px) 36vw, 50vw" loading="eager" className="object-cover" />
          </div>
        ))}
        <picture className="poster invisible absolute inset-0">
          <source media="(max-width: 767.98px)" srcSet={site.hero.video.posterMobile} />
          <img src={site.hero.video.poster} alt="" className="size-full object-cover" />
        </picture>
      </div>
    </div>
  );
}
