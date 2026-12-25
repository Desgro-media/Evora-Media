"use client";
import { useRef } from "react";
import { useInView } from "@/lib/hooks";

/** Muted loop that only downloads and plays while it is near the viewport. */
export function LoopVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useInView(ref, (v) => {
    const el = ref.current;
    if (!el) return;
    if (v && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
    else el.pause();
  }, "15%");
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden tabIndex={-1} className={className} />;
}
