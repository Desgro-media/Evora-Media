"use client";
import { Fragment, useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

type Props = { as?: ElementType; children: ReactNode; className?: string; id?: string; delay?: number; start?: string };

/** Words rise out of overflow-hidden masks when the block reaches 85% of the viewport. */
export function TextReveal({ as: Tag = "p", children, className = "", id, delay = 0, start = "top 85%" }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current!;
    const scrollTrigger = { trigger: el, start, once: true };
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const pops = el.querySelectorAll(".stop, .pop");
      const split = SplitText.create(el, {
        type: "lines,words",
        mask: "words",
        wordsClass: "word",
        autoSplit: true,
        aria: "none",
        ignore: ".pop",
        onSplit: (s) => gsap.from(s.words, { yPercent: 110, duration: 0.9, stagger: 0.05, delay, ease: "power3.out", scrollTrigger }),
      });
      if (pops.length) gsap.from(pops, { scale: 0, duration: 0.5, delay: delay + 0.6, stagger: 0.1, ease: "back.out(1.5)", scrollTrigger });
      return () => split.revert();
    });
    mm.add(MQ.reduced, () => { gsap.from(el, { opacity: 0, duration: 0.4, scrollTrigger }); });
  }, { scope: ref });
  return <Tag ref={ref} id={id} className={className}>{children}</Tag>;
}

/** Red square full stop, kept on the same line as the last word. */
export function WithStop({ children }: { children: string }) {
  const words = children.split(" ");
  const last = words.pop();
  return (
    <>
      {words.length > 0 && words.join(" ") + " "}
      <span className="whitespace-nowrap">{last}<span className="stop" aria-hidden /></span>
    </>
  );
}

/** Lines separated by explicit breaks, ending in the red square. */
export function Headline({ lines }: { lines: string[] }) {
  return lines.map((l, i) => (
    <Fragment key={l}>
      {i === lines.length - 1 ? <WithStop>{l}</WithStop> : <>{l} <br /></>}
    </Fragment>
  ));
}
