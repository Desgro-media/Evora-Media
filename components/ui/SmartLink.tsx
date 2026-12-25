"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import { useExperience } from "@/components/providers/Experience";

/** Anchor links scroll through Lenis; everything else behaves like a normal link. */
export function SmartLink({ href, onClick, ...rest }: ComponentProps<"a"> & { href: string }) {
  const { scrollTo } = useExperience();
  if (href.startsWith("#"))
    return (
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          onClick?.(e);
          scrollTo(href);
        }}
        {...rest}
      />
    );
  if (href.startsWith("/")) return <Link href={href} onClick={onClick} {...rest} />;
  return <a href={href} onClick={onClick} {...rest} />;
}
