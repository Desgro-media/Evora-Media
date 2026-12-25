import Image from "next/image";
import type { Picture } from "@/data/content";

/** Fills its (relative) parent. Missing images show a line drawing with a clear label. */
export function Photo({ picture, sizes, className = "", decorative = false, preload = false }: { picture: Picture; sizes: string; className?: string; decorative?: boolean; preload?: boolean }) {
  return (
    <>
      <Image src={picture.src} alt={decorative ? "" : picture.alt} fill sizes={sizes} preload={preload} style={picture.focus ? { objectPosition: picture.focus } : undefined} className={`object-cover ${className}`} />
      {picture.placeholder && (
        <span className="absolute left-3 top-3 bg-night/85 px-2.5 py-1 text-xs text-ivory sm:left-4 sm:top-4">Placeholder: image to be supplied</span>
      )}
    </>
  );
}
