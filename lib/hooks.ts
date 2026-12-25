"use client";
import { useEffect, useSyncExternalStore, type RefObject } from "react";

export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}

/** Runs `cb(true/false)` as the element enters and leaves the viewport. */
export function useInView(ref: RefObject<Element | null>, cb: (visible: boolean) => void, margin = "0px") {
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => cb(e.isIntersecting), { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Flags the element with data-live while visible, which runs its CSS marquees. */
export function useLive(ref: RefObject<HTMLElement | null>) {
  useInView(ref, (v) => { if (ref.current) ref.current.dataset.live = String(v); }, "10%");
}
