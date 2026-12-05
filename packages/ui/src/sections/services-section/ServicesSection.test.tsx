import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import type { SectionProps } from "../types";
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
});
