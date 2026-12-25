import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/layout/PageFrame";
import { CallToAction } from "@/components/sections/CallToAction";
import { PhotoGrid } from "@/components/sections/PhotoGrid";
import { ArrowUpRight } from "@/components/ui/icons";
import { Photo } from "@/components/ui/Photo";
import { Title } from "@/components/ui/Title";
import { films, work } from "@/data/content";
import { filmSlide } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => work.items.map(({ slug }) => ({ slug }));

const find = (slug: string) => work.items.findIndex((item) => item.slug === slug);

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const project = work.items[find((await params).slug)];
  return project ? pageMetadata({ title: project.name, description: project.summary, path: `/work/${project.slug}`, image: project.photos[0].src }) : {};
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const index = find((await params).slug);
  if (index < 0) notFound();
  const project = work.items[index];
  const next = work.items[(index + 1) % work.items.length];
  const slides = [
    ...films.items.filter((film) => film.project === project.slug).map(filmSlide),
    ...project.photos.map((image) => ({ image, title: project.name, label: image.design ? "3D design" : project.type })),
  ];

  return (
    <PageFrame solidHeader>
      <section aria-labelledby="page-title" className="bg-navy pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="shell page-grid gap-y-10">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="eyebrow text-gold"><Link href="/work" className="inline-block py-2 hover:underline">Our work</Link></nav>
            <Title as="h1" id="page-title" size="hero" lines={[project.name]} className="mt-4 text-balance" />
            <p className="mt-6 max-w-lg text-lg text-ivory/85">{project.summary}</p>
            <dl className="mt-10 max-w-lg">
              {[["Type", project.type], ["Project", project.place]].map(([term, value]) => (
                <div key={term} className="grid grid-cols-[7rem_1fr] border-t border-ivory/20 py-3 last:border-b">
                  <dt className="text-ivory/70">{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-square overflow-hidden bg-night lg:col-span-6 lg:col-start-7" style={{ "--focus": project.position } as React.CSSProperties}>
            <Photo picture={project.cover ?? project.photos[0]} preload sizes="(max-width: 1023px) 130vw, 900px" className="[object-position:var(--focus)]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="photos-title" className="on-ivory section-y bg-ivory text-navy">
        <div className="shell">
          <Title id="photos-title" tone="light" lines={["See it from *every side.*"]} />
          <div className="mt-10 lg:mt-14"><PhotoGrid items={slides} /></div>
          <Link href={`/work/${next.slug}`} className="group mt-16 flex items-end justify-between gap-6 border-t border-navy/20 pt-6 transition-colors duration-300 hover:text-bronze">
            <span>
              <span className="eyebrow block text-bronze">Next project</span>
              <span className="mt-2 block font-display text-2xl tracking-[-0.03em] lg:text-3xl">{next.name}</span>
            </span>
            <ArrowUpRight className="mb-1 size-7 shrink-0 text-bronze transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
      <CallToAction />
    </PageFrame>
  );
}
