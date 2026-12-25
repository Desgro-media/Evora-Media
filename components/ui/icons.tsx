type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", "aria-hidden": true } as const;

export const ArrowRight = ({ className }: P) => (
  <svg viewBox="0 0 40 24" className={className} {...base} strokeWidth={3}><path d="M0 12h37M27 2l10 10-10 10" /></svg>
);
export const ArrowLeft = ({ className }: P) => (
  <svg viewBox="0 0 40 24" className={className} {...base} strokeWidth={3}><path d="M40 12H3M13 2 3 12l10 10" /></svg>
);
export const Expand = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={1.5}><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg>
);
export const Close = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={1.5}><path d="m5 5 14 14M19 5 5 19" /></svg>
);
