import type { GridItem } from "@/components/sections/PhotoGrid";
import { films, glimpse, hero, work, type Film } from "@/data/content";

export const filters = [
  { id: "all", label: "All" },
  { id: "pavilions", label: "Pavilions" },
  { id: "stands", label: "Exhibition stands" },
  { id: "kiosks", label: "Kiosks" },
  { id: "designs", label: "3D designs" },
  { id: "films", label: "Films" },
  { id: "concepts", label: "Concepts" },
] as const;
export type FilterId = (typeof filters)[number]["id"];

const byType: Record<string, FilterId> = { "Country pavilion": "pavilions", "Exhibition stand": "stands", "Mall kiosk": "kiosks" };

export const filmSlide = (film: Film): GridItem => ({
  image: { src: film.poster, alt: `Frame from the film: ${film.title}` },
  video: film.src,
  length: film.length,
  title: film.title,
  label: film.detail,
});

type Entry = GridItem & { filter: FilterId };

const groups: Entry[][] = [
  ...work.items.map((project) =>
    project.photos.map((image) => ({
      image,
      title: project.name,
      label: image.design ? `${project.type}, 3D design` : project.type,
      filter: image.design ? ("designs" as const) : byType[project.type] ?? ("stands" as const),
    })),
  ),
  films.items.map((film) => ({ ...filmSlide(film), filter: "films" as const })),
  [{ image: hero.image, title: "Double-decker stand" }, ...glimpse.items].map(({ image, title }) => ({ image, title, label: "EVORA design concept", filter: "concepts" as const })),
];

/**
 * Everything in the gallery. It follows data/content.ts, so new project photos appear here by themselves.
 * Takes one picture from each group in turn, so views of the same stand do not sit side by side.
 */
export const galleryItems: Entry[] = Array.from({ length: Math.max(...groups.map((group) => group.length)) }, (_, round) =>
  groups.flatMap((group) => group.slice(round, round + 1)),
).flat();
