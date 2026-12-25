import type { ReactNode } from "react";
import { Brackets } from "./Brackets";
import { SmartLink } from "./SmartLink";

/** Label rolls up while a duplicate rolls in from below. */
export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}

const variants = {
  red: "btn-red bg-red text-white",
  ink: "bg-ink text-white",
  outline: "border border-current",
};

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: keyof typeof variants;
  className?: string;
  wrapClassName?: string;
};

export function Button({ children, href, onClick, variant = "red", className = "", wrapClassName = "" }: Props) {
  const cls = `t-ui flex min-h-11 w-full items-center justify-center rounded-btn px-[max(18px,1.4vw)] py-[max(10px,0.75vw)] whitespace-nowrap transition-colors duration-300 ${variants[variant]} ${className}`;
  return (
    <Brackets className={wrapClassName}>
      {href ? (
        <SmartLink href={href} onClick={onClick} className={cls}><Roll>{children}</Roll></SmartLink>
      ) : (
        <button type="button" onClick={onClick} className={cls}><Roll>{children}</Roll></button>
      )}
    </Brackets>
  );
}
