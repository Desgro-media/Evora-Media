"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

/** Sticky button on phones and tablets. Steps aside while the hero button or the brief form is on screen. */
export function WhatsAppFloat() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHidden(visible.size > 0);
    }, { rootMargin: "-20% 0px -20% 0px" });
    const areas = document.querySelectorAll("[data-hide-float]");
    if (areas.length === 0) setHidden(false);
    areas.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside aria-label="Quick contact">
    <WhatsAppLink
      placement="sticky"
      className={`fixed bottom-4 right-4 z-30 inline-flex min-h-13 items-center gap-3 bg-gold px-5 font-medium text-night outline-1 outline-night/30 transition-[opacity,translate,visibility] duration-500 ease-calm lg:hidden ${hidden ? "invisible translate-y-4 opacity-0" : ""}`}
    >
      WhatsApp
      <ArrowUpRight />
    </WhatsAppLink>
    </aside>
  );
}
