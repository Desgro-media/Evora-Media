"use client";
import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = Omit<ComponentProps<"a">, "href"> & { message?: string; placement: string };

/** Every WhatsApp link goes through here so clicks are counted once, by placement. */
export function WhatsAppLink({ message, placement, children, ...props }: Props) {
  return (
    <a {...props} href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { placement })}>
      {children}
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}
