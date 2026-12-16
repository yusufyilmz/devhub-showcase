import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import {
  authorableSectionTypes,
  type CustomSection,
  createEmptyProfile,
  sectionRegistry,
} from "@shared/types";

import { RegisteredSections } from "./RegisteredSections";
import { createSectionExample } from "./section-catalog/section-example";

const profile = createEmptyProfile({ email: "studio@example.test" });
const sample: CustomSection = {
  id: "custom-aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  items: [
    { body: "My answer", id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", title: "A question", url: "" },
  ],
  renderer: "accordion",
  sectionType: "faq",
  title: "Questions",
  visible: true,
};
function publish(customSections: CustomSection[]) {
  return renderToStaticMarkup(
    <RegisteredSections
      profile={{ ...profile, customSections }}
      renderers={Object.fromEntries(
        Object.values(sectionRegistry).flatMap(({ renderers }) =>
          renderers.map((kind) => [kind, null]),
        ),
      )}
    />,
  );
}
describe("Portfolio section rendering", () => {
  it.each(authorableSectionTypes)("renders the %s example with its saved ID", (type) => {
    const { section } = createSectionExample(type);
    const html = publish([section]);
    expect(html).toContain(`data-section-type="${type}"`);
    expect(html).toContain(`id="${section.id}"`);
  });
  it("builds a contents list from visible section anchors", () => {
    const { section } = createSectionExample("table-of-contents");
    const result = publish([section, sample]);
    expect(result).toContain(`href="#${sample.id}"`);
  });
  it("renders a saved typed section without an app renderer and hides unpublished content", () => {
    const result = publish([
      sample,
      {
        ...sample,
        id: "custom-cccccccc-cccc-4ccc-8ccc-cccccccccccc",
        title: "Hidden",
        visible: false,
      },
    ]);
    expect(result).toContain("Questions");
    expect(result).toContain("A question");
    expect(result).not.toContain("Hidden");
  });
});
