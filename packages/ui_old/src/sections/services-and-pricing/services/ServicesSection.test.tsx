import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { customSectionSchema } from "@shared/types";

import type { SectionProps } from "../../types";
import { ServicesSection } from "./ServicesSection";

const section: SectionProps["section"] = {
  id: "custom-00000000-0000-4000-8000-000000000001",
  items: [
    { body: "Interviews and usability tests.", id: "research", title: "Design research", url: "" },
  ],
  options: { layout: "services-editorial" },
  renderer: "cards",
  title: "Design services",
  visible: true,
};

describe("ServicesSection editorial layout", () => {
  it("renders a numbered list with the authored content", () => {
    const html = renderToStaticMarkup(<ServicesSection section={section} />);
    expect(html).toContain('data-section-layout="services-editorial"');
    expect(html).toContain("<ol");
    expect(html).toContain("Design research");
    expect(html).toContain("Interviews and usability tests.");
  });

  it("keeps the default layout when none is chosen and hides invisible sections", () => {
    expect(
      renderToStaticMarkup(<ServicesSection section={{ ...section, options: undefined }} />),
    ).not.toContain("data-section-layout");
    expect(renderToStaticMarkup(<ServicesSection section={{ ...section, visible: false }} />)).toBe(
      "",
    );
  });

  it.each([
    ["services-packages", "From €600"],
    ["services-index", "Research"],
  ] as const)("accepts and renders saved %s sections", (layout, expected) => {
    const saved = customSectionSchema.parse({
      ...section,
      items: [
        {
          body: "Interviews and usability tests.",
          id: "00000000-0000-4000-8000-000000000001",
          period: "Research",
          title: "Design research",
          url: "",
          value: "From €600",
        },
      ],
      options: { layout },
      sectionType: "services",
    });

    const html = renderToStaticMarkup(<ServicesSection section={saved} />);

    expect(html).toContain(`data-section-layout="${layout}"`);
    expect(html).toContain(expected);
    expect(html).toContain("Design research");
  });
});
