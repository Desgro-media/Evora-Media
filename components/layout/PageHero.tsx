import Image from "next/image";
import { Title } from "@/components/ui/Title";
import { hero, type Picture } from "@/data/content";

type Props = { label: React.ReactNode; title: string[]; text: string; image?: Picture; concept?: boolean; children?: React.ReactNode };

/** Opening of every inner page: heading on the left columns, text on column 7, over an optional image. */
export function PageHero({ label, title, text, image, concept, children }: Props) {
  return (
    <section aria-labelledby="page-title" className={`relative isolate flex flex-col justify-end overflow-hidden bg-night ${image ? "min-h-[min(82svh,620px)] lg:min-h-[600px]" : ""}`}>
      {image && (
        <div className="absolute inset-0 -z-10">
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 767px) 120vw, 100vw" preload fetchPriority="high" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night via-night/65 to-night/40" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-night/90 to-transparent" />
        </div>
      )}
      <div className="shell page-grid items-end gap-y-6 pb-12 pt-36 lg:pb-16 lg:pt-44">
        <div className="animate-rise lg:col-span-6">
          <div className="eyebrow text-gold">{label}</div>
          <Title as="h1" size="hero" id="page-title" lines={title} className="mt-5" />
        </div>
        <div className="animate-rise [animation-delay:100ms] lg:col-span-6 lg:col-start-7 lg:pb-2">
          <p className="max-w-lg text-lg text-ivory/90">{text}</p>
          {children}
          {concept && <p className="eyebrow mt-6 text-ivory/75">{hero.credit}</p>}
        </div>
      </div>
    </section>
  );
}
