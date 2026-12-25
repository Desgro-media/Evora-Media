import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowUpRight } from "./icons";

const shift = "shrink-0 transition-transform duration-500 ease-calm group-hover:translate-x-0.5 group-hover:-translate-y-0.5";
const variants = {
  gold: "min-h-14 bg-gold px-5 text-night hover:bg-ivory",
  outline: "min-h-11 border border-gold/70 px-4 text-ivory hover:bg-gold hover:text-night",
};
export const buttonClass = (variant: keyof typeof variants) =>
  `group inline-flex items-center justify-between gap-6 text-[0.9375rem] font-medium leading-snug transition-colors duration-300 active:translate-y-px ${variants[variant]}`;

export function ButtonLink({ variant = "gold", className = "", children, ...props }: ComponentProps<typeof Link> & { variant?: keyof typeof variants }) {
  return (
    <Link {...props} className={`${buttonClass(variant)} ${className}`}>
      {children}
      <ArrowUpRight className={`size-5 ${shift}`} />
    </Link>
  );
}

export function ArrowLink({ tone = "dark", className = "", children, ...props }: ComponentProps<typeof Link> & { tone?: "dark" | "light" }) {
  return (
    <Link
      {...props}
      className={`group inline-flex min-h-11 items-center justify-between gap-8 border-b py-2 font-medium transition-colors duration-300 ${
        tone === "dark" ? "border-gold/70 hover:text-gold" : "border-bronze/60 hover:text-bronze"
      } ${className}`}
    >
      {children}
      <ArrowUpRight className={`size-5 ${shift} ${tone === "dark" ? "text-gold" : "text-bronze"}`} />
    </Link>
  );
}
