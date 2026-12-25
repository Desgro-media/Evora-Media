"use client";
import Image from "next/image";
import { useRef } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { TextReveal } from "@/components/ui/TextReveal";
import { mailto, site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const { brand, footer, nav } = site;

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap.from(".f-letter", { yPercent: 115, duration: 1, stagger: 0.05, ease: "power3.out", scrollTrigger: { trigger: ".f-mark", start: "top 92%", once: true } });
      gsap.from(".f-rule", { scaleX: 0, duration: 1.2, ease: "power2.inOut", scrollTrigger: { trigger: ".f-rule", start: "top 92%", once: true } });
    });
  }, { scope: root });

  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline md:min-h-0";
  return (
    <footer ref={root} id="contact" data-nav="dark" className="bg-ink px-side pt-[24vw] pb-6 text-white outline-none md:pt-[8vw]">
      <TextReveal as="h2" className="t-ui text-white/70">{footer.kicker}</TextReveal>
      <SmartLink href={mailto} className="group mt-1 inline-block max-w-full py-2 md:mt-[1vw]">
        <TextReveal as="span" className="display block text-[8vw] transition-colors duration-300 group-hover:text-red md:text-[7vw]">{brand.email}</TextReveal>
      </SmartLink>
      <div className="f-rule mt-8 h-px origin-left bg-white/40 md:mt-[2.5vw]" />

      <div className="mt-10 grid grid-cols-2 gap-x-[5vw] gap-y-12 md:mt-[3vw] md:grid-cols-[auto_1fr_auto] md:gap-[4vw]">
        <p className="f-mark stack display text-[20vw] !leading-[0.8] md:row-span-2 md:text-[19vw]" aria-label={brand.name} role="img">
          {brand.wordmark.map((line, li) => (
            <span key={line} aria-hidden className={`word-mask flex overflow-hidden ${li ? "text-[0.345em]" : ""}`}>
              {[...line].map((ch, i) => <span key={i} className="f-letter block whitespace-pre">{ch}</span>)}
              {li === brand.wordmark.length - 1 && <span className="f-letter flex items-end pb-[0.12em]"><span className="stop" /></span>}
            </span>
          ))}
        </p>

        <SmartLink href={mailto} className="group relative block aspect-[4/5] w-[34vw] self-center justify-self-center md:order-last md:row-span-2 md:mr-[2vw] md:w-[17vw]">
          <span className="absolute inset-0 rotate-[9deg] rounded-btn bg-white/20" />
          <span className="absolute inset-0 rotate-[2deg] rounded-btn bg-red" />
          <span className="absolute inset-0 flex -rotate-6 flex-col rounded-btn bg-paper p-2 text-ink transition-transform duration-500 ease-out3 group-hover:-translate-y-5 group-hover:-rotate-[10deg] group-focus-visible:-translate-y-5 md:p-[0.8vw]">
            <span className="relative block flex-1 overflow-hidden"><Image src={footer.promo.image.src} alt="" fill sizes="(min-width:768px) 17vw, 34vw" className="object-cover" /></span>
            <span className="display mt-2 block text-[4.6vw] md:mt-[0.8vw] md:text-[1.9vw]">{footer.promo.title}</span>
            <span className="mt-1 hidden text-[max(12px,0.9vw)] leading-snug md:block">{footer.promo.body}</span>
            <span className="t-ui mt-1 text-red md:mt-[0.6vw]">{footer.promo.cta}</span>
          </span>
        </SmartLink>

        <div className="contents md:grid md:grid-cols-2 md:gap-[2vw]">
          <address className="not-italic">
            {brand.phones.map((p) => (
              <a key={p.href} href={p.href} className="mb-3 block min-h-11 md:min-h-0">
                <span className="t-ui block text-white/60">{p.label}</span><span className="underline-offset-4 hover:underline">{p.display}</span>
              </a>
            ))}
          </address>
          <ul className="md:order-last">
            {brand.regions.map((r) => <li key={r}>{r}</li>)}
            {footer.socials.map((s) => (
              <li key={s.label}><a className={link} href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <ul className="max-md:col-span-2 max-md:grid max-md:grid-cols-2">
            {nav.links.map((l) => <li key={l.href}><SmartLink className={link} href={l.href}>{l.label}</SmartLink></li>)}
          </ul>
        </div>
      </div>

      <div className="t-ui mt-14 flex flex-col gap-2 text-white/60 md:mt-[4vw] md:flex-row md:justify-between">
        <span>© {brand.name}</span>
        <span className="flex gap-6">{footer.legal.map((l) => <SmartLink key={l.href} className={link} href={l.href}>{l.label}</SmartLink>)}</span>
      </div>
    </footer>
  );
}
