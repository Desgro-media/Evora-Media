"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useExperience } from "@/components/providers/Experience";
import { Brackets } from "@/components/ui/Brackets";
import { Button, Roll } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { mailto, site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { useMedia } from "@/lib/hooks";
import { themeAt } from "@/lib/theme";

const MenuCamera = dynamic(() => import("@/components/ui/MenuCamera"), { ssr: false });

function MenuIcon({ open }: { open: boolean }) {
  const line = "absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-400 ease-roll";
  return (
    <span className="relative block h-3 w-[18px]" aria-hidden>
      <span className={`${line} top-0 ${open ? "translate-y-[5.25px] rotate-45" : ""}`} />
      <span className={`${line} top-[5.25px] ${open ? "scale-x-0" : ""}`} />
      <span className={`${line} top-[10.5px] ${open ? "-translate-y-[5.25px] -rotate-45" : ""}`} />
    </span>
  );
}

export function Nav() {
  const { entered, sound, setSound, menuOpen, setMenuOpen } = useExperience();
  const root = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(site.nav.links[0].href);
  const [used, setUsed] = useState(false); // Three.js loads on first open only
  const desktop = useMedia("(min-width: 768px)");
  const { links, cta } = site.nav;

  // Follow the section underneath: colour theme and current link.
  useEffect(() => {
    let dirty = true, last = "", lastHref = "";
    const mark = () => { dirty = true; };
    const tick = () => {
      if (!dirty || !nav.current) return;
      dirty = false;
      const theme = themeAt(innerWidth / 2, 44) ?? "dark";
      if (theme !== last) nav.current.dataset.theme = last = theme;
      let current = links[0].href;
      for (const l of links) {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.5) current = l.href;
      }
      if (current !== lastHref) setActive((lastHref = current));
    };
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    window.addEventListener("themechange", mark);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
      window.removeEventListener("themechange", mark);
      gsap.ticker.remove(tick);
    };
  }, [links]);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop, () => {
      tl.current = gsap.timeline({ paused: true })
        .set(".menu-d", { visibility: "visible" })
        .fromTo(".menu-d", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power4.inOut" })
        .from(".menu-divider", { scaleY: 0, duration: 0.8, ease: "power2.inOut" }, 0.45)
        .from(".menu-d .menu-word", { yPercent: 110, duration: 0.7, stagger: 0.06, ease: "power3.out" }, 0.5)
        .from(".menu-side", { opacity: 0, duration: 0.6, ease: "power3.out" }, 0.75);
      return () => { tl.current = null; };
    });
    mm.add(MQ.mobile, () => {
      tl.current = gsap.timeline({ paused: true })
        .set(".menu-m", { visibility: "visible" })
        .from(".menu-backdrop", { opacity: 0, duration: 0.35, ease: "power2.inOut" })
        .fromTo(".menu-card", { clipPath: "inset(0% 0% calc(100% - 44px) calc(100% - 44px) round 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", duration: 0.55, ease: "power4.inOut" }, 0)
        .from(".menu-m .menu-word", { y: 18, opacity: 0, duration: 0.45, stagger: 0.04, ease: "power3.out" }, 0.28);
      return () => { tl.current = null; };
    });
    mm.add(MQ.reduced, () => {
      tl.current = gsap.timeline({ paused: true }).set([".menu-d", ".menu-m"], { visibility: "visible" }).from([".menu-d", ".menu-m"], { opacity: 0, duration: 0.2 });
      return () => { tl.current = null; };
    });
  }, { scope: root });

  useEffect(() => {
    if (menuOpen) {
      setUsed(true);
      tl.current?.timeScale(1).play();
    } else tl.current?.timeScale(1.5).reverse();
  }, [menuOpen, desktop]);

  // Esc closes; Tab stays inside the nav and menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggle.current?.focus();
      }
      if (e.key !== "Tab") return;
      const items = [...root.current!.querySelectorAll<HTMLElement>("a[href],button")].filter((el) => el.checkVisibility({ visibilityProperty: true }));
      const i = items.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length]?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  const close = () => setMenuOpen(false);
  const label = menuOpen ? "Close" : "Menu";

  return (
    <div ref={root} inert={!entered}>
      <header ref={nav} data-theme="dark" className={`nav pointer-events-none fixed inset-x-0 top-0 flex items-center justify-between px-side py-4 md:py-[max(18px,1.5vw)] ${menuOpen ? "z-[62] !text-white" : "z-50"}`}>
        <div className="pointer-events-auto flex items-center gap-3">
          <SmartLink href="#home" onClick={close} aria-label={`${site.brand.name}, back to top`} className="grid h-11 min-w-11 place-items-center">
            <Image src={site.brand.logo} alt="" width={562} height={322} sizes="80px" loading="eager" className="h-auto w-9 transition-transform duration-300 hover:scale-110 md:w-[max(38px,2.9vw)]" />
          </SmartLink>
          <button type="button" aria-pressed={sound} aria-label="Sound" onClick={() => setSound(!sound)} className={`hideable t-ui min-h-11 px-2 ${menuOpen ? "max-md:invisible" : ""}`}>
            [ Sound: {sound ? "On" : "Off"} ]
          </button>
        </div>
        <nav aria-label="Main" className="pointer-events-auto flex items-center gap-[1vw]">
          <Button href={cta.href} onClick={close} wrapClassName="max-md:hidden!">{cta.label}</Button>
          <Brackets>
            <button ref={toggle} type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)} className="t-ui flex size-11 items-center justify-center gap-3 md:w-auto md:px-3">
              <span className="max-md:hidden"><Roll>{label}</Roll></span>
              <MenuIcon open={menuOpen} />
            </button>
          </Brackets>
        </nav>
      </header>

      {/* Desktop: full-screen overlay */}
      <div className="menu-d invisible fixed inset-0 z-[60] bg-black text-white max-md:hidden" role="dialog" aria-modal aria-label="Menu">
        <span className="menu-divider absolute inset-y-0 left-1/2 w-px origin-top bg-white/25" />
        <div className="grid h-full grid-cols-2">
          <div className="flex flex-col justify-center px-side pt-[4vw]">
            <ul>
              {links.map((l) => (
                <li key={l.href} className="overflow-hidden">
                  <SmartLink href={l.href} onClick={close} aria-current={active === l.href ? "true" : undefined}
                    className={`menu-word display block w-fit pr-4 text-[min(5.5vw,11.5dvh)] !leading-[1.02] transition-colors duration-300 ${active === l.href ? "text-red" : "text-white/40 hover:text-white focus-visible:text-white"}`}>
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="menu-side relative">
            {used && desktop && <MenuCamera active={menuOpen} />}
            <div className="t-ui absolute inset-x-[4vw] bottom-[3vw] flex justify-between text-white/60">
              <a href={mailto} className="transition-colors hover:text-white">{site.brand.email}</a>
              <span>{site.brand.regions.join(" / ")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: hamburger grows into a card */}
      <div className="menu-m invisible fixed inset-0 z-[60] md:hidden" role="dialog" aria-modal aria-label="Menu">
        <div className="menu-backdrop absolute inset-0 bg-black/40" onClick={close} />
        <div className="menu-card absolute top-[23px] right-[calc(var(--side)+7px)] flex w-[265px] flex-col gap-5 bg-ink p-4 pt-14 text-white">
          <ul className="flex flex-col items-start">
            {links.map((l) => (
              <li key={l.href} className="menu-word">
                <SmartLink href={l.href} onClick={close} aria-current={active === l.href ? "true" : undefined} className="t-ui flex min-h-11 items-center text-[15px]">
                  <span className={`rounded-btn py-1.5 ${active === l.href ? "bg-white px-2.5 text-ink" : ""}`}>[ {l.label} ]</span>
                </SmartLink>
              </li>
            ))}
          </ul>
          <SmartLink href={cta.href} onClick={close} className="menu-word btn-red t-ui flex min-h-12 items-center justify-center rounded-btn bg-red">{cta.label}</SmartLink>
        </div>
      </div>
    </div>
  );
}
