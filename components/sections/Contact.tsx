import { ArrowUpRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Motion";
import { Title } from "@/components/ui/Title";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { brand, contact } from "@/data/content";
import { BriefForm } from "./BriefForm";

/** `page` makes this the main content of /contact. */
export function Contact({ page = false }: { page?: boolean }) {
  return (
    <section id="contact" data-hide-float aria-labelledby="contact-title" className={`section-y bg-slate ${page ? "pt-32 lg:pt-44" : ""}`}>
      <div className="shell page-grid gap-y-14">
        <Reveal className="lg:col-span-5">
          <p className={`eyebrow ${page ? "text-gold" : ""}`}>{page ? "Contact" : contact.label}</p>
          <Title as={page ? "h1" : "h2"} id="contact-title" lines={contact.title} className="mt-6" />
          <p className="mt-6 text-ivory/75">{contact.text.map((line) => <span key={line} className="block">{line} </span>)}</p>
          <p className="eyebrow mt-10 text-ivory/75">{contact.whatsappLabel}</p>
          <WhatsAppLink placement="contact" className="group mt-1 inline-flex min-h-12 items-center gap-3 text-2xl text-gold sm:text-[1.75rem]">
            {brand.whatsapp.display}
            <ArrowUpRight className="size-6 transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </WhatsAppLink>
          <dl className="mt-8 grid max-w-md gap-x-6 border-t border-ivory/20 pt-5 sm:grid-cols-[auto_1fr] sm:items-center">
            <dt className="text-ivory/70">Email</dt>
            <dd><a href={`mailto:${brand.email}`} className="inline-block py-2 transition-colors duration-300 hover:text-gold">{brand.email}</a></dd>
            <dt className="text-ivory/70">Call India</dt>
            <dd><a href={brand.phoneIndia.href} className="inline-block py-2 transition-colors duration-300 hover:text-gold">{brand.phoneIndia.display}</a></dd>
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7"><BriefForm /></Reveal>
      </div>
    </section>
  );
}
