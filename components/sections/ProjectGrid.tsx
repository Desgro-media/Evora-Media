import Link from "next/link";
import { Reveal, Unveil } from "@/components/ui/Motion";
import { Photo } from "@/components/ui/Photo";
import { films, type Project } from "@/data/content";

/** Project cards on a light background. Each one links to its project page. */
export function ProjectGrid({ projects, heading: Heading = "h3" }: { projects: Project[]; heading?: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:grid-cols-3 lg:gap-y-14">
      {projects.map((project, i) => {
        const hasFilm = films.items.some((film) => film.project === project.slug);
        return (
          <li key={project.slug}>
            <Reveal delay={(i % 3) * 0.08}>
              <Link href={`/work/${project.slug}`} className="group block">
                <Unveil className="aspect-square bg-navy/10" style={{ "--focus": project.position } as React.CSSProperties}>
                  <Photo picture={project.cover ?? project.photos[0]} decorative sizes="(max-width: 767px) 60vw, (max-width: 1023px) 84vw, 680px" className="[object-position:var(--focus)] transition-transform duration-[1.4s] ease-calm group-hover:scale-[1.04]" />
                  {/* With a mouse, hovering shows a second view of the project. */}
                  <span className="absolute inset-0 hidden opacity-0 transition-opacity duration-700 ease-calm group-hover:opacity-100 [@media(hover:hover)]:block">
                    <Photo picture={project.photos[1]} decorative sizes="680px" className="object-[50%_35%]" />
                  </span>
                  <span className="absolute bottom-0 right-0 bg-night/85 px-2.5 py-1 text-xs text-ivory sm:px-3 sm:py-1.5 sm:text-sm">{project.photos.length} photos{hasFilm && <span className="max-sm:hidden"> and film</span>}</span>
                </Unveil>
                <span className="eyebrow mt-5 hidden text-bronze sm:block">{project.type}</span>
                <Heading className="mt-4 text-[1.0625rem] leading-snug transition-colors duration-300 group-hover:text-bronze sm:mt-2 sm:text-[1.375rem]">{project.name}</Heading>
                <span className="mt-1 block text-sm text-navy/75 sm:text-base">{project.place}</span>
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
