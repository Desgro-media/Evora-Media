"use client";
import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Soft fade and rise, once, when the block scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

const inView = { once: true, margin: "0px 0px -10% 0px" } as const;

/** Uncovers a picture from the bottom up while it settles into its final size. */
export function Unveil({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <m.span className={`relative block overflow-hidden ${className}`} style={style} initial="hidden" whileInView="shown" viewport={inView}>
      <m.span
        data-unveil
        className="absolute inset-0 block"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.12 }, shown: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 } }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.span>
    </m.span>
  );
}

/** Gold hairline that draws itself from left to right. */
export function Rule({ delay = 0 }: { delay?: number }) {
  return (
    <m.span aria-hidden data-reveal className="absolute inset-x-0 top-0 h-px origin-left bg-gold" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={inView} transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }} />
  );
}
