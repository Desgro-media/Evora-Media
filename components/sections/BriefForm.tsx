"use client";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Actions";
import { ArrowUpRight } from "@/components/ui/icons";
import { contact, services } from "@/data/content";
import { track } from "@/lib/analytics";
import { emptyBrief, formatBrief, validateBrief, type Brief, type BriefErrors } from "@/lib/brief";
import { whatsappUrl } from "@/lib/whatsapp";

const field = "mt-1 block min-h-12 w-full appearance-none border-b bg-transparent py-2 text-ivory placeholder:text-ivory/60 transition-colors duration-300 focus:border-gold focus:outline-none focus-visible:outline-none focus:shadow-[0_1px_0_var(--color-gold)]";
const secondary = "min-h-11 border-b border-ivory/40 text-[0.9375rem] transition-colors duration-300 hover:border-gold hover:text-gold";

function Field({ name, label, required, error, className = "", children }: {
  name: keyof Brief;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: (props: { id: string; name: string; required?: boolean; "aria-invalid"?: true; "aria-describedby"?: string; className: string }) => React.ReactNode;
}) {
  const id = `brief-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[0.9375rem]">{label}{required && <span className="text-gold" aria-hidden> *</span>}</label>
      {children({
        id,
        name,
        required,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? `${id}-error` : undefined,
        className: `${field} ${error ? "border-error" : "border-ivory/45"}`,
      })}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-error">{error}</p>}
    </div>
  );
}

export function BriefForm() {
  const [brief, setBrief] = useState<Brief>(emptyBrief);
  const [errors, setErrors] = useState<BriefErrors>({});
  const [status, setStatus] = useState("");
  const [sentUrl, setSentUrl] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(false);

  // Service buttons link here with ?service=events, which selects that service.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("service");
    const service = services.items.find((item) => item.id === id);
    if (service) setBrief((b) => ({ ...b, service: service.name }));
  }, []);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (!started.current) {
      started.current = true;
      track("form_start");
    }
    setBrief((b) => ({ ...b, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus("");
    setSentUrl("");
  };

  /** Shows any problems and moves focus to the first one. */
  const isReady = () => {
    const found = validateBrief(brief);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (!first) return true;
    setStatus("");
    (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
    return false;
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isReady()) return;
    const url = whatsappUrl(formatBrief(brief, { bold: true }));
    window.open(url, "_blank", "noopener,noreferrer");
    track("brief_submitted", { service: brief.service });
    setSentUrl(url);
    setStatus("Your brief is ready in WhatsApp. Press send there to share it with us.");
  };

  const copy = async () => {
    if (!isReady()) return;
    setSentUrl("");
    try {
      await navigator.clipboard.writeText(formatBrief(brief));
      track("brief_copied");
      setStatus("Brief copied. You can paste it into any message or email.");
    } catch {
      setStatus("Your browser blocked copying. Please use Download brief instead.");
    }
  };

  const download = () => {
    if (!isReady()) return;
    setSentUrl("");
    const url = URL.createObjectURL(new Blob([formatBrief(brief)], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "evora-project-brief.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    track("brief_downloaded");
    setStatus("Brief downloaded as evora-project-brief.txt.");
  };

  const text = { onChange: change };
  return (
    <form ref={form} onSubmit={send} noValidate aria-label="Project brief">
      <p className="text-sm text-ivory/70"><span className="text-gold">*</span> Required</p>
      <div className="mt-5 grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <Field name="name" label="Your name" required error={errors.name}>{(p) => <input {...p} {...text} value={brief.name} autoComplete="name" placeholder="Full name" />}</Field>
        <Field name="company" label="Company">{(p) => <input {...p} {...text} value={brief.company} autoComplete="organization" placeholder="Company name" />}</Field>
        <Field name="email" label="Email address" required error={errors.email} className="sm:col-span-2">{(p) => <input {...p} {...text} value={brief.email} type="email" autoComplete="email" placeholder="you@company.com" />}</Field>
        <Field name="service" label="What are you planning?" required error={errors.service}>
          {(p) => (
            <div className="relative">
              <select {...p} {...text} value={brief.service} className={`${p.className} pr-8 *:bg-slate *:text-ivory ${brief.service ? "" : "text-ivory/60"}`}>
                <option value="">Select a service</option>
                {services.items.map((s) => <option key={s.id}>{s.name}</option>)}
              </select>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.25} aria-hidden className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2"><path d="m4 7 6 6 6-6" /></svg>
            </div>
          )}
        </Field>
        <Field name="location" label="Project location">{(p) => <input {...p} {...text} value={brief.location} placeholder="City, country" />}</Field>
        <Field name="date" label="Target date">{(p) => <input {...p} {...text} value={brief.date} type="date" className={`${p.className} scheme-dark ${brief.date ? "" : "text-ivory/60"}`} />}</Field>
        <Field name="budget" label="Indicative budget (optional)">{(p) => <input {...p} {...text} value={brief.budget} placeholder="Amount and currency" />}</Field>
        <Field name="details" label="A little about your project" className="sm:col-span-2">
          {(p) => <textarea {...p} {...text} value={brief.details} rows={4} maxLength={1500} placeholder="Venue, size, requirements, or the idea you have in mind" className={`${p.className} resize-y`} />}
        </Field>
      </div>

      <button type="submit" className={`${buttonClass("gold")} mt-9 w-full`}>
        {contact.submit}
        <ArrowUpRight className="size-5 shrink-0 transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>
      <p className="mt-4 text-[0.9375rem] text-ivory/75">{contact.note}</p>
      <div className="mt-3 flex gap-7">
        <button type="button" onClick={copy} className={secondary}>Copy brief</button>
        <button type="button" onClick={download} className={secondary}>Download brief</button>
      </div>
      <p role="status" className={status ? "mt-6 border border-gold/60 p-4" : ""}>
        {status}
        {sentUrl && <> <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4">WhatsApp did not open? Open it here.</a></>}
      </p>
    </form>
  );
}
