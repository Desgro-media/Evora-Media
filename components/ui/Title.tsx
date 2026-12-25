"use client";
import * as m from "motion/react-m";

type Props = { lines: string[]; as?: "h1" | "h2"; size?: "hero" | "section"; tone?: "dark" | "light"; id?: string; className?: string };

const ease = [0.22, 1, 0.36, 1] as const;
const group = { hidden: {}, shown: { transition: { staggerChildren: 0.12 } } };
const rise = { hidden: { y: "112%" }, shown: { y: 0, transition: { duration: 0.95, ease } } };

/**
 * Heading whose lines rise into place one after the other. *Marked* words become the gold serif italic accent.
 * Page titles animate with CSS on load, so they do not wait for JavaScript.
 */
export function Title({ lines, as = "h2", size = "section", tone = "dark", id, className = "" }: Props) {
  const Tag = m[as];
  const onLoad = as === "h1";
  return (
    <Tag id={id} className={`${size === "hero" ? "title-hero" : "title-section"} ${className}`} variants={group} initial={onLoad ? false : "hidden"} whileInView={onLoad ? undefined : "shown"} viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
      {lines.map((line, i) => {
        const text = line.split(/(\*[^*]+\*)/).filter(Boolean).map((part) =>
          part.startsWith("*") ? <em key={part} className={`accent ${tone === "dark" ? "text-gold" : "text-bronze"}`}>{part.slice(1, -1)}</em> : part,
        );
        return (
          <span key={line} className="line-mask block">
            {onLoad ? (
              <span className="line-load block" style={{ animationDelay: `${80 + i * 120}ms` }}>{text}</span>
            ) : (
              <m.span data-reveal variants={rise} className="block">{text}</m.span>
            )}
            {i < lines.length - 1 && " "}
          </span>
        );
      })}
    </Tag>
  );
}
