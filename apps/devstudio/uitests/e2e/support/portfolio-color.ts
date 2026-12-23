import type { Page } from "@playwright/test";

/** Reads a theme or accent channel triple from the page's CSS, as "rgb(r, g, b)". */
export function portfolioColor(
  page: Page,
  attribute: "data-portfolio-theme" | "data-preview-accent",
  value: string,
  name: string,
) {
  return page.evaluate(
    ([attribute, value, name]) => {
      const element = document.createElement("div");
      element.setAttribute(attribute, value);
      document.body.append(element);
      const channels = getComputedStyle(element).getPropertyValue(name).trim();
      element.remove();
      return `rgb(${channels.split(/\s+/).join(", ")})`;
    },
    [attribute, value, name] as const,
  );
}
