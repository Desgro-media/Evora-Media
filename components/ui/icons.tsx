type Props = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, viewBox: "0 0 20 20", "aria-hidden": true } as const;

export const ArrowUpRight = ({ className = "size-5" }: Props) => <svg {...base} className={className}><path d="M4 16 16 4M6 4h10v10" /></svg>;
export const ArrowRight = ({ className = "size-5" }: Props) => <svg {...base} className={className}><path d="M2.5 10h15M12 4.5l5.5 5.5-5.5 5.5" /></svg>;
export const ArrowDown = ({ className = "size-5" }: Props) => <svg {...base} className={className}><path d="M10 2.5v15M4.5 12l5.5 5.5 5.5-5.5" /></svg>;
export const Close = ({ className = "size-6" }: Props) => <svg {...base} className={className}><path d="m4 4 12 12M16 4 4 16" /></svg>;
export const Menu = ({ className = "size-6" }: Props) => <svg {...base} className={className}><path d="M2 7h16M2 13h16" /></svg>;
export const Play = ({ className = "size-3" }: Props) => <svg {...base} className={className}><path d="M5 3v14l12-7z" /></svg>;
export const Pause = ({ className = "size-3" }: Props) => <svg {...base} strokeWidth={2} className={className}><path d="M6 3v14M14 3v14" /></svg>;
export const Star = ({ className = "size-3" }: Props) => <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden className={className}><path d="M10 0c.9 6.2 3.8 9.1 10 10-6.2.9-9.1 3.8-10 10-.9-6.2-3.8-9.1-10-10 6.2-.9 9.1-3.8 10-10z" /></svg>;
