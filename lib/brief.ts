import { brand } from "@/data/content";

export type Brief = {
  name: string;
  company: string;
  email: string;
  service: string;
  location: string;
  date: string;
  budget: string;
  details: string;
};
export type BriefErrors = Partial<Record<keyof Brief, string>>;

export const emptyBrief: Brief = { name: "", company: "", email: "", service: "", location: "", date: "", budget: "", details: "" };

export function validateBrief(brief: Brief): BriefErrors {
  const errors: BriefErrors = {};
  if (!brief.name.trim()) errors.name = "Please add your name.";
  if (!brief.email.trim()) errors.email = "Please add your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(brief.email.trim())) errors.email = "Please check the email address, for example you@company.com.";
  if (!brief.service) errors.service = "Please choose what you are planning.";
  return errors;
}

export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** `bold` adds WhatsApp's *bold* markers. */
export function formatBrief(brief: Brief, { bold = false } = {}) {
  const strong = (text: string) => (bold ? `*${text}*` : text);
  const rows: [string, string][] = [
    ["Name", brief.name],
    ["Company", brief.company],
    ["Email", brief.email],
    ["Planning", brief.service],
    ["Location", brief.location],
    ["Target date", brief.date && formatDate(brief.date)],
    ["Indicative budget", brief.budget],
  ];
  const lines = rows.filter(([, value]) => value.trim()).map(([label, value]) => `${strong(`${label}:`)} ${value.trim()}`);
  const details = brief.details.trim();
  return [strong(`Project brief for ${brand.name}`), "", ...lines, ...(details ? ["", strong("About the project:"), details] : [])].join("\n");
}
