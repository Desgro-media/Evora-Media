export type Theme = "light" | "dark" | "red";

/** Theme of the last [data-nav] block in document order that contains the point. */
export function themeAt(x: number, y: number): Theme | null {
  let found: Theme | null = null;
  document.querySelectorAll<HTMLElement>("[data-nav]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.height && y >= r.top && y < r.bottom && x >= r.left && x <= r.right) found = el.dataset.nav as Theme;
  });
  return found;
}
