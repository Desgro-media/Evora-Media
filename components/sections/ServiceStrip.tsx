import { Star } from "@/components/ui/icons";
import { strip } from "@/data/content";

/** Runs edge to edge of the page grid: first word on the left margin, last word on the right. */
export function ServiceStrip() {
  return (
    <section aria-label="Services at a glance" className="border-t border-ivory/10 bg-navy">
      <ul className="shell eyebrow grid grid-cols-2 gap-x-6 gap-y-4 py-7 md:flex md:items-center md:justify-between">
        {strip.map((item, i) => (
          <li key={item} className="flex items-center gap-4 md:contents">
            <Star className={`size-3 shrink-0 text-gold ${i === 0 ? "md:hidden" : ""}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
