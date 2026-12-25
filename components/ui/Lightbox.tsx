"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Picture } from "@/data/content";
import { ArrowRight, Close } from "./icons";

/** With `video`, the picture is used as the cover of a film. */
export type Slide = { image: Picture; label: string; title: string; video?: string };
const iconButton = "grid size-12 place-items-center border border-ivory/35 transition-colors duration-300 hover:border-gold hover:text-gold";

/** Full-screen viewer for pictures and films. Open while `index` is a number. */
export function Lightbox({ slides, index, onChange }: { slides: Slide[]; index: number | null; onChange: (index: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const current = index === null ? null : slides[index];
  const step = (by: number) => index !== null && onChange((index + by + slides.length) % slides.length);

  useEffect(() => {
    if (index !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [index]);

  return (
    <dialog
      ref={dialog}
      aria-label={current?.title ?? "Viewer"}
      onKeyDown={(e) => {
        // Inside a film the arrow keys belong to the player.
        if (e.target instanceof HTMLVideoElement) return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClose={() => onChange(null)}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-night text-ivory open:animate-[rise_0.5s_var(--ease-calm)_both]"
    >
      {current && index !== null && (
        <div className="flex h-full flex-col gap-5 p-5 sm:p-8">
          <div className="flex shrink-0 items-center justify-between">
            <p className="text-sm tabular-nums tracking-[0.12em]"><span className="sr-only">Item </span>{index + 1} / {slides.length}</p>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close viewer" className={iconButton}><Close className="size-5" /></button>
          </div>
          <div className="relative min-h-0 flex-1">
            {current.video ? (
              <video key={current.video} src={current.video} poster={current.image.src} controls autoPlay playsInline className="absolute inset-0 size-full object-contain" />
            ) : (
              <>
            <p className="absolute inset-0 grid place-items-center text-ivory/70">Loading image</p>
            <Image key={current.image.src} src={current.image.src} alt={current.image.alt} fill sizes="95vw" className="animate-rise object-contain" />
              </>
            )}
          </div>
          <div className="flex shrink-0 items-end justify-between gap-6" aria-live="polite">
            <div>
              <p className="eyebrow text-gold">{current.label}</p>
              <p className="mt-1 text-xl leading-snug">{current.title}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Previous" className={iconButton}><ArrowRight className="size-5 rotate-180" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next" className={iconButton}><ArrowRight /></button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
