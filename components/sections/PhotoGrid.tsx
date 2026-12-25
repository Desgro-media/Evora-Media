"use client";
import Image from "next/image";
import { useState } from "react";
import { Play } from "@/components/ui/icons";
import { Lightbox, type Slide } from "@/components/ui/Lightbox";

export type GridItem = Slide & { length?: string };

/** Even grid of pictures and films that open in the viewer. `captions` shows the title under each one. */
export function PhotoGrid({ items, captions = false, tone = "light" }: { items: GridItem[]; captions?: boolean; tone?: "light" | "dark" }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className={`grid grid-cols-2 gap-x-4 md:gap-x-8 lg:grid-cols-3 ${captions ? "gap-y-8 lg:gap-y-10" : "gap-y-4 md:gap-y-8"}`}>
        {items.map((item, i) => (
          <li key={item.video ?? item.image.src} className="animate-rise">
            <button type="button" aria-haspopup="dialog" onClick={() => setIndex(i)} className="group block w-full text-left">
              <span className={`relative block aspect-[4/3] overflow-hidden ${tone === "light" ? "bg-navy/10" : "bg-navy"}`}>
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 1023px) 60vw, 500px" className="object-cover object-[50%_22%] transition-transform duration-[1.4s] ease-calm group-hover:scale-[1.04]" />
                {item.video && <span className="absolute bottom-0 right-0 flex items-center gap-2 bg-night/85 px-3 py-1.5 text-sm tabular-nums text-ivory transition-colors duration-300 group-hover:bg-gold group-hover:text-night"><Play /><span className="sr-only">Film, </span>{item.length}</span>}
              </span>
              {captions && (
                <>
                  <span className="mt-3 block text-[1.0625rem] leading-snug sm:text-lg">{item.title}</span>
                  <span className={`mt-0.5 block text-sm ${tone === "light" ? "text-navy/75" : "text-ivory/75"}`}>{item.label}</span>
                </>
              )}
            </button>
          </li>
        ))}
      </ul>
      <Lightbox slides={items} index={index} onChange={setIndex} />
    </>
  );
}
