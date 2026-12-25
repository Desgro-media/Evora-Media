import { ArrowLink } from "@/components/ui/Actions";
import { Reveal, Unveil } from "@/components/ui/Motion";
import { Photo } from "@/components/ui/Photo";
import { Title } from "@/components/ui/Title";
import { services } from "@/data/content";
import { StandGallery } from "./StandGallery";

const SIZES = "(max-width: 1023px) 100vw, 700px";

/** Every service in full, one band each, with the picture changing sides. */
export function ServiceRows() {
  return (
    <>
      <nav aria-label="Services on this page" className="border-b border-ivory/10 bg-navy">
        <ul className="shell grid gap-x-8 py-4 sm:grid-cols-2 lg:grid-cols-5 lg:py-6">
          {services.items.map((service, i) => (
            <li key={service.id}>
              <a href={`#${service.id}`} className="flex min-h-11 items-center gap-3 text-[0.9375rem] transition-colors duration-300 hover:text-gold"><span className="text-sm text-gold">0{i + 1}</span>{service.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      {services.items.map((service, i) => {
        const light = i % 2 === 1;
        return (
          <section key={service.id} id={service.id} aria-labelledby={`${service.id}-title`} className={`section-y ${light ? "on-ivory bg-ivory text-navy" : "bg-navy"}`}>
            <div className="shell page-grid items-start gap-y-10">
              <Reveal className={`lg:row-start-1 ${light ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-5 lg:col-start-1"}`}>
                <p className={`eyebrow ${light ? "text-bronze" : "text-gold"}`}>0{i + 1} / {service.name}</p>
                <Title id={`${service.id}-title`} lines={[service.title]} className="mt-5" />
                <p className={`mt-5 text-lg ${light ? "text-navy/75" : "text-ivory/75"}`}>{service.text}</p>
                <ul aria-label="Included" className="mt-8">
                  {service.tags.map((tag) => <li key={tag} className={`border-t py-3 last:border-b ${light ? "border-navy/20" : "border-ivory/20"}`}>{tag}</li>)}
                </ul>
                <ArrowLink href={`/contact?service=${service.id}`} tone={light ? "light" : "dark"} className="mt-8">{service.cta}</ArrowLink>
              </Reveal>
              <Reveal className={`lg:row-start-1 ${light ? "lg:col-span-6 lg:col-start-1" : "lg:col-span-6 lg:col-start-7"}`}>
                {service.gallery ? (
                  <StandGallery slides={service.gallery} start={2} sizes={SIZES} />
                ) : (
                  service.image && <Unveil className="aspect-[4/3] bg-night"><Photo picture={service.image} sizes={SIZES} /></Unveil>
                )}
              </Reveal>
            </div>
          </section>
        );
      })}
    </>
  );
}
