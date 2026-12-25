"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { themeAt } from "@/lib/theme";

/** Arrow cursor that flips black/white with the background. Fine pointers on desktop only. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (min-width: 768px)", () => {
      let x = -100, y = -100, dirty = false;
      const root = document.documentElement;
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        x = e.clientX; y = e.clientY; dirty = true;
        root.classList.add("has-cursor");
        el.style.opacity = "1";
        el.style.transform = `translate3d(${x}px,${y}px,0)`;
        const hot = (e.target as Element).closest?.("a,button,[role=button],[data-hot]");
        (el.firstElementChild as HTMLElement).style.transform = hot ? "scale(1.35)" : "";
      };
      const leave = () => { el.style.opacity = "0"; };
      const scroll = () => { dirty = true; };
      const tick = () => {
        if (!dirty) return;
        dirty = false;
        const over = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
        const t = over ?? themeAt(x, y);
        el.style.color = t === "light" ? "#000" : "#fff";
      };
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("scroll", scroll, { passive: true });
      root.addEventListener("pointerleave", leave);
      gsap.ticker.add(tick);
      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("scroll", scroll);
        root.removeEventListener("pointerleave", leave);
        root.classList.remove("has-cursor");
        gsap.ticker.remove(tick);
        el.style.opacity = "0";
      };
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[100] opacity-0 transition-colors duration-200">
      <svg width="22" height="26" viewBox="0 0 22 26" className="origin-top-left transition-transform duration-300">
        <path d="M1 1v20l5.6-5 3.8 8.6 4-1.8-3.8-8.4H18z" fill="currentColor" />
      </svg>
    </div>
  );
}
