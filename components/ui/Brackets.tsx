import type { ReactNode } from "react";

/** Four thin viewfinder corners that spread outward on hover. */
export function Brackets({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`brk ${className}`}>
      {children}
      <i /><i /><i /><i />
    </span>
  );
}
