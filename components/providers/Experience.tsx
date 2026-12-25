"use client";
import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { site } from "@/data/site";
import { gsap, MQ, ScrollTrigger } from "@/lib/gsap";

type Ctx = {
  entered: boolean;
  finishEnter: () => void;
  sound: boolean;
  setSound: (on: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  setLock: (key: string, on: boolean) => void;
  scrollTo: (href: string) => void;
};

const ExperienceContext = createContext<Ctx | null>(null);
export const useExperience = () => {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used inside <Experience>");
  return ctx;
};

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Experience({ children }: { children: ReactNode }) {
  const [entered, setEntered] = useState(false);
  const [sound, setSoundState] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useRef<Lenis | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const locks = useRef(new Set<string>());

  const applyLock = useCallback(() => {
    const locked = locks.current.size > 0;
    if (locked) lenis.current?.stop();
    else lenis.current?.start();
    // Without Lenis (reduced motion) the native scroll has to be locked instead.
    if (!lenis.current) document.documentElement.style.overflow = locked ? "hidden" : "";
  }, []);

  const setLock = useCallback((key: string, on: boolean) => {
    if (on) locks.current.add(key);
    else locks.current.delete(key);
    applyLock();
  }, [applyLock]);

  // The inline script in layout.tsx has already decided whether to show the loader.
  useIsoLayoutEffect(() => {
    if ("entered" in document.documentElement.dataset) setEntered(true);
    else {
      history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      locks.current.add("loader");
    }
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const l = new Lenis({ autoRaf: false, lerp: 0.11 });
      lenis.current = l;
      l.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => l.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      applyLock();
      return () => {
        gsap.ticker.remove(raf);
        l.destroy();
        lenis.current = null;
      };
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    if (document.readyState !== "complete") window.addEventListener("load", refresh, { once: true });
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [applyLock]);

  const setSound = useCallback((on: boolean) => {
    setSoundState(on);
    if (!audio.current) {
      if (!on) return;
      audio.current = new Audio(site.audio);
      audio.current.loop = true;
      audio.current.volume = 0;
    }
    const a = audio.current;
    if (on) a.play().catch(() => setSoundState(false));
    gsap.to(a, { volume: on ? 0.5 : 0, duration: 0.8, overwrite: true, onComplete: () => { if (!on) a.pause(); } });
  }, []);

  useEffect(() => {
    const onVis = () => {
      if (!audio.current || !sound) return;
      if (document.hidden) audio.current.pause();
      else audio.current.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [sound]);
  useEffect(() => () => audio.current?.pause(), []);

  const finishEnter = useCallback(() => {
    try { sessionStorage.setItem("entered", "1"); } catch {}
    document.documentElement.dataset.entered = "";
    setEntered(true);
    setLock("loader", false);
    ScrollTrigger.refresh();
  }, [setLock]);

  useEffect(() => { setLock("menu", menuOpen); }, [menuOpen, setLock]);

  const scrollTo = useCallback((href: string) => {
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    // Release the menu lock first: Lenis cancels a running scroll when it restarts
    locks.current.delete("menu");
    applyLock();
    if (lenis.current) lenis.current.scrollTo(target, { duration: 1.4, force: true, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else target.scrollIntoView();
    target.tabIndex = -1;
    requestAnimationFrame(() => target.focus({ preventScroll: true })); // after the page stops being inert
  }, [applyLock]);

  const value = useMemo(
    () => ({ entered, finishEnter, sound, setSound, menuOpen, setMenuOpen, setLock, scrollTo }),
    [entered, finishEnter, sound, setSound, menuOpen, setLock, scrollTo],
  );
  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

/** The rest of the page cannot be reached while the loader or menu is open. */
export function PageShell({ children }: { children: ReactNode }) {
  const { entered, menuOpen } = useExperience();
  return <div inert={!entered || menuOpen}>{children}</div>;
}
