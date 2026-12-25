"use client";
import { useEffect, useState } from "react";
import { filters, galleryItems, type FilterId } from "@/lib/gallery";
import { PhotoGrid } from "./PhotoGrid";

const count = (id: FilterId) => (id === "all" ? galleryItems.length : galleryItems.filter((item) => item.filter === id).length);

/** The chosen filter is kept in the address (?show=films) so it can be linked to and shared. */
export function GalleryBrowser() {
  const [filter, setFilter] = useState<FilterId>("all");
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("show");
    const match = filters.find((item) => item.id === wanted);
    if (match) setFilter(match.id);
  }, []);

  const choose = (id: FilterId) => {
    setFilter(id);
    window.history.replaceState(null, "", id === "all" ? "/gallery" : `/gallery?show=${id}`);
  };
  const items = filter === "all" ? galleryItems : galleryItems.filter((item) => item.filter === filter);

  return (
    <>
      <div role="group" aria-label="Filter the gallery" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === filter}
            onClick={() => choose(item.id)}
            className={`flex min-h-11 shrink-0 items-center gap-2 border px-4 text-[0.9375rem] transition-colors duration-300 ${item.id === filter ? "border-navy bg-navy text-ivory" : "border-navy/35 hover:border-bronze hover:text-bronze"}`}
          >
            {item.label}<span className="text-sm opacity-80">{count(item.id)}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{items.length} items shown</p>
      <div key={filter} className="mt-8 lg:mt-12"><PhotoGrid items={items} captions /></div>
    </>
  );
}
