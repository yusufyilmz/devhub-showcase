import {
  type AuthorableSectionType,
  authorableSections,
  type CustomSection,
  getSectionRenderers,
} from "@internal/types";
import type { SectionProps } from "@mystudio/ui/sections";

import { type StoryContent, sectionContent } from "../../../catalog/sections/section-content";

export type SectionExample = Pick<SectionProps, "anchors" | "language" | "preview"> & {
  section: CustomSection;
};

export function createSectionExample(
  type: AuthorableSectionType,
  state: "default" | "compact" | "empty" = "default",
  assetUrl = (file: string) => `/examples/${file}.svg`,
): SectionExample {
  const sample: StoryContent = sectionContent(assetUrl)[type];
  const empty = state === "empty";
  const section: CustomSection = {
    id: `custom-example-${type}`,
    items: empty
      ? []
      : (sample.items ?? []).map((item, index) => ({
          url: "",
          ...item,
          id: `${type}-${index + 1}`,
        })),
    options: empty
      ? {}
      : {
          columns: 3,
          description: sample.description,
          ...sample.options,
          ...(state === "compact" && { columns: 1 }),
        },
    renderer: getSectionRenderers(type)[0],
    sectionType: type,
    title: empty ? authorableSections[type].name : sample.title,
    visible: true,
  };
  return {
    anchors:
      !empty && type === "table-of-contents"
        ? [
            { id: "introduction", title: "Introduction" },
            { id: "work", title: "Selected work" },
          ]
        : [],
    preview: true,
    section,
  };
}
