import type { PageForgePageDraft } from "@internal/types/page";

import { type CopyField, sectionTextFields } from "../../document/sections/copy-fields";
import { type SectionImageField, sectionImageFields } from "../../document/sections/image-fields";

type PageSection = PageForgePageDraft["sections"][number];

export type InlineTarget = { element: HTMLElement; sectionId: string } & (
  | { kind: "text"; field: CopyField }
  | { kind: "image"; image: SectionImageField }
);

// Content inside these controls switches tabs or opens panels, so a click must keep doing that.
const keepsClick = '[role="tab"], summary, [aria-expanded]';
const plain = (value: string) => value.replace(/\s+/g, " ").trim();

function innermost(element: Element, text: string) {
  return !Array.from(element.children).some((child) => plain(child.textContent ?? "") === text);
}

// Picks the field for each element on the page. Repeats inside one block follow page order.
function matcher<T extends { scope: string }>(fields: T[], value: (field: T) => string) {
  const used = new Map<string, number>();
  return (element: Element, shown: string) => {
    const same = fields.filter((field) => value(field) === shown);
    const block = element.closest("[id^='node-']")?.id.slice("node-".length);
    const inBlock = same.filter((field) => field.scope === block);
    const matches = inBlock.length ? inBlock : same;
    const key = `${inBlock.length ? block : ""}:${shown}`;
    const index = used.get(key) ?? 0;
    used.set(key, index + 1);
    return matches[Math.min(index, matches.length - 1)];
  };
}

function sectionTargets(
  wrapper: Element,
  section: PageSection,
  assetUrl: (id: string) => string,
): InlineTarget[] {
  const text = matcher(sectionTextFields(section), (item) => plain(item.field.value));
  // next/image rewrites `src` to an absolute address, so compare both sides resolved.
  const resolved = (src: string) => new URL(src, wrapper.baseURI).href;
  const image = matcher(sectionImageFields(section), (item) => resolved(assetUrl(item.assetId)));
  const sectionId = section.id;
  return Array.from(wrapper.querySelectorAll<HTMLElement>("*")).flatMap(
    (element): InlineTarget[] => {
      if (element.closest(keepsClick)) return [];
      if (element.tagName === "IMG") {
        const match = image(element, resolved(element.getAttribute("src") ?? ""));
        return match ? [{ element, image: match, kind: "image", sectionId }] : [];
      }
      const shown = plain(element.textContent ?? "");
      if (!shown || !innermost(element, shown)) return [];
      const match = text(element, shown);
      return match ? [{ element, field: match.field, kind: "text", sectionId }] : [];
    },
  );
}

/** Finds the text and photos that can be changed in place. `clear` removes the added attributes. */
export function markInlineTargets(
  root: ParentNode,
  sections: readonly PageSection[],
  assetUrl: (id: string) => string,
) {
  const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-design-item]")).flatMap(
    (wrapper) => {
      const section = sections.find((item) => item.id === wrapper.dataset.designItem);
      return section ? sectionTargets(wrapper, section, assetUrl) : [];
    },
  );
  const added: HTMLElement[] = [];
  for (const [index, { element }] of targets.entries()) {
    element.dataset.inlineTarget = String(index);
    if (element.tabIndex < 0 && !element.hasAttribute("tabindex")) {
      element.tabIndex = 0;
      added.push(element);
    }
  }
  return {
    clear: () => {
      for (const { element } of targets) delete element.dataset.inlineTarget;
      for (const element of added) element.removeAttribute("tabindex");
    },
    targets,
  };
}
