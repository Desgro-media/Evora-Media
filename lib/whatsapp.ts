import { brand } from "@/data/content";

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${brand.whatsapp.number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
