import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { brand, footer, markets } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-night pb-24 pt-14 lg:pb-8 lg:pt-20">
      <div className="shell">
        <div className="page-grid items-center gap-y-8 border-b border-ivory/15 pb-12">
          <Image src={brand.logo.src} alt={brand.logo.alt} width={brand.logo.width} height={brand.logo.height} sizes="128px" className="h-24 w-auto lg:col-span-4" />
          <div className="lg:col-span-4">
            <p className="font-serif text-2xl font-light italic text-gold">{brand.tagline}</p>
            <p className="mt-1 text-ivory/70">{footer.line}</p>
          </div>
          <WhatsAppLink placement="footer" className="group inline-flex min-h-11 items-center justify-between gap-6 justify-self-start border-b border-gold/70 py-2 lg:col-span-4 font-medium transition-colors duration-300 hover:text-gold lg:justify-self-stretch">
            WhatsApp {brand.whatsapp.display}
            <ArrowUpRight className="size-5 text-gold transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </WhatsAppLink>
        </div>

        <div className="page-grid gap-y-14 py-14">
          <nav aria-labelledby="quick-links" className="lg:col-span-3">
            <h2 id="quick-links" className="font-display text-2xl tracking-[-0.03em]">Quick links</h2>
            <ul className="mt-6">
              {footer.links.map((link) => (
                <li key={link.label} className="border-b border-ivory/10">
                  <Link href={link.href} className="block py-3 text-ivory/80 transition-colors duration-300 hover:text-gold">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="locations" className="lg:col-span-8 lg:col-start-5">
            <p className="eyebrow text-gold">{footer.locationsLabel}</p>
            <h2 id="locations" className="mt-3 font-display text-3xl tracking-[-0.03em]">{footer.locationsTitle}</h2>
            <p className="mt-2 text-ivory/70">{footer.locationsText}</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-8">
              {markets.items.map((market) => (
                <li key={market.code}>
                  <WhatsAppLink
                    placement={`location_${market.code.toLowerCase()}`}
                    message={`Hello EVORA, I would like to discuss a project in ${market.name === "United Arab Emirates" ? "the United Arab Emirates" : market.name}.`}
                    className="group flex h-full md:min-h-52 flex-col border border-ivory/20 p-5 transition-colors duration-300 hover:border-gold"
                  >
                    <span className="flex justify-between text-gold">
                      <span className="eyebrow">{market.code}</span>
                      <ArrowUpRight className="size-4 transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span className="mt-7 text-xl leading-snug">{market.name}</span>
                    <span className="mt-1 text-[0.9375rem] text-ivory/70">{market.detail}</span>
                    <span className="mt-auto pt-6 text-[0.9375rem] font-medium text-gold">{footer.discuss}</span>
                  </WhatsAppLink>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="grid grid-cols-2 items-center gap-x-8 lg:grid-cols-12 border-t border-ivory/15 pt-5 text-sm text-ivory/70">
          <p className="col-span-2 py-2 lg:col-span-4">{footer.copyright}</p>
          <a href="#top" className="justify-self-start py-3 lg:col-span-4 transition-colors duration-300 hover:text-gold">Back to top ↑</a>
          <Link href="/privacy" className="justify-self-end py-3 lg:col-span-4 transition-colors duration-300 hover:text-gold">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
