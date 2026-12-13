import type { AuthorableSectionType } from "@shared/types";

import { createSectionExample, type SectionProps } from "../sections";

export function sectionStory(
  type: AuthorableSectionType,
  state: "default" | "compact" | "empty" = "default",
): SectionProps {
  return createSectionExample(
    type,
    state,
    (file) =>
      new URL(`./examples/${file}.svg`, globalThis.location?.href ?? "http://localhost:6006/").href,
  );
}
