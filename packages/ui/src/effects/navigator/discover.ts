import type { NavigatorDiscovery, NavigatorEntry } from "./types";

export function discoverEntries({
  selector = "main section, main [data-page-section]",
  headingSelector = "h1, h2",
}: NavigatorDiscovery = {}): NavigatorEntry[] {
  return Array.from(document.querySelectorAll<HTMLElement>(selector))
    .filter((node) => {
      const parent = node.parentElement?.closest(selector);
      const nested = parent && parent.querySelector(headingSelector)?.closest(selector) === parent;
      return (
        !nested &&
        node.getClientRects().length > 0 &&
        !node.closest("[hidden], [aria-hidden='true']") &&
        node.querySelector(headingSelector)?.closest(selector) === node
      );
    })
    .map((node, index) => {
      if (!node.id) {
        let number = index + 1;
        while (document.getElementById(`navigator-entry-${number}`)) number += 1;
        node.id = `navigator-entry-${number}`;
      }
      return {
        description: Array.from(node.querySelectorAll("p:not(.eyebrow)"))
          .find(
            (paragraph) =>
              paragraph.closest(selector) === node &&
              paragraph.textContent !== paragraph.textContent?.toUpperCase(),
          )
          ?.textContent?.trim()
          .slice(0, 160),
        id: node.id,
        title: node.querySelector(headingSelector)?.textContent?.trim() || "Section",
      };
    });
}

/** The last entry whose top has passed the upper third of the viewport. */
export function currentEntry(entries: NavigatorEntry[]): string {
  const visible = entries.filter(({ id }) => document.getElementById(id)?.getClientRects().length);
  if (
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8
  )
    return visible.at(-1)?.id ?? "";
  return (
    visible
      .filter(
        ({ id }) =>
          (document.getElementById(id)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY) <=
          window.innerHeight * 0.35,
      )
      .at(-1)?.id ??
    visible[0]?.id ??
    ""
  );
}
