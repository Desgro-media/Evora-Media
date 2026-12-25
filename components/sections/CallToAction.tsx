import { ButtonLink } from "@/components/ui/Actions";
import { Reveal } from "@/components/ui/Motion";
import { Title } from "@/components/ui/Title";
import { cta } from "@/data/content";

export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="section-y bg-slate">
      <Reveal className="shell page-grid items-end gap-y-8">
        <Title id="cta-title" lines={cta.title} className="lg:col-span-6" />
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="max-w-md text-ivory/75">{cta.text}</p>
          <ButtonLink href={cta.button.href} className="mt-6 w-full sm:w-auto sm:min-w-72">{cta.button.label}</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
