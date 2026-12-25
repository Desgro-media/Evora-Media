import { Reveal } from "./Motion";
import { Title } from "./Title";

type Props = { id: string; label: string; title: string[]; tone?: "dark" | "light"; children?: React.ReactNode };

/** Shared section opening: heading on columns 1 to 6, side text or link on column 7, both ending on one line. */
export function SectionHead({ id, label, title, tone, children }: Props) {
  return (
    <Reveal className="page-grid items-end gap-y-6">
      <div className="lg:col-span-6">
        <p className="eyebrow">{label}</p>
        <Title id={id} lines={title} tone={tone} className="mt-6 lg:whitespace-nowrap" />
      </div>
      {children && <div className={`max-w-md lg:col-span-6 lg:col-start-7 lg:pb-1 ${tone === "light" ? "text-navy/75" : "text-ivory/75"}`}>{children}</div>}
    </Reveal>
  );
}
