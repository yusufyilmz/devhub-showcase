// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  authorableSectionTypes,
  createSectionTemplate,
  profile,
  profileSchema,
} from "@internal/types";

import { LiveSectionPreview } from "./LiveSectionPreview";
import { sectionExamples, viewOnlySectionExamples } from "./preview-examples";
import { createSectionExample } from "./section-example";

describe("LiveSectionPreview", () => {
  afterEach(cleanup);

  it("provides a renderable example for every registered and view-only section", () => {
    expect(sectionExamples.map(({ id }) => id)).toEqual([
      ...authorableSectionTypes,
      ...Object.keys(viewOnlySectionExamples),
    ]);
    for (const { id, name } of sectionExamples) {
      const { unmount } = render(<LiveSectionPreview exampleId={id} />);
      const example = screen.getByRole("region", { name: `${name} section example` });
      expect(example.lastElementChild?.firstElementChild, name).toBeTruthy();
      unmount();
    }
  });

  it("uses supplied draft content, including legacy sections", () => {
    const { section } = createSectionExample("services");
    render(
      <LiveSectionPreview
        exampleId="services"
        section={{ ...section, sectionType: undefined, title: "Draft services" }}
      />,
    );
    expect(screen.getByRole("heading", { name: "Draft services" })).toBeTruthy();
  });

  it("retains the chosen feature icon and layout when reading a saved profile", () => {
    const example = createSectionExample("features").section;
    const draft = {
      ...profile,
      customSections: [
        {
          ...example,
          id: "custom-bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
          items: [
            {
              body: "Browse reports by topic.",
              featureIcon: "filter",
              id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
              title: "Find reports",
              url: "",
            },
          ],
          options: { layout: "features-walkthrough" },
        },
      ],
    };
    const saved = profileSchema.parse(JSON.parse(JSON.stringify(draft))).customSections?.[0];
    expect(saved?.options?.layout).toBe("features-walkthrough");
    expect(saved?.items[0]?.featureIcon).toBe("filter");
  });

  it("shows each real block layout, persists it, and retains it in configuration-only templates", () => {
    const cases = [
      ["hero", "hero-centered"],
      ["hero", "hero-cover"],
      ["faq", "faq-stacked"],
      ["faq", "faq-reversed"],
      ["features", "features-bento"],
      ["features", "features-walkthrough"],
      ["about", "about-field-notes"],
      ["about-hero", "about-hero-split"],
      ["custom", "custom-notebook"],
      ["custom", "custom-specimen-board"],
      ["text", "text-pull-quote"],
      ["services", "services-packages"],
      ["services", "services-index"],
      ["stats", "stats-metric-index"],
      ["stats", "stats-summary-band"],
      ["testimonials", "testimonials-quote-pair"],
      ["testimonials", "testimonials-project-spotlight"],
      ["about", "about-editorial"],
      ["blog-page", "blog-featured"],
      ["careers", "careers-openings"],
      ["contact-form", "contact-split"],
      ["pricing", "pricing-comparison"],
      ["plans", "pricing-comparison"],
    ] as const;
    for (const [id, layout] of cases) {
      const sample = createSectionExample(id).section;
      const section = {
        ...sample,
        id: "custom-aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa" as const,
        items: [],
        options: { ...sample.options, layout, mediaUrl: undefined },
      };
      const draft = { ...profile, customSections: [section] };
      const persisted = profileSchema.parse(JSON.parse(JSON.stringify(draft)));
      expect(persisted.customSections?.[0]?.options?.layout).toBe(layout);
      expect(createSectionTemplate(persisted, "Layout variant").sections[0]?.options?.layout).toBe(
        layout,
      );
      const { container, unmount } = render(
        <LiveSectionPreview exampleId={id} exampleLayout={layout} />,
      );
      expect(container.querySelector(`[data-section-layout="${layout}"]`)).toBeTruthy();
      unmount();
    }
    const incompatible = createSectionExample("services").section;
    expect(
      profileSchema.safeParse({
        ...profile,
        customSections: [
          {
            ...incompatible,
            id: "custom-aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
            items: [],
            options: { layout: "hero-cover" },
          },
        ],
      }).success,
    ).toBe(false);
  });

  it("keeps live providers and contact form submission disabled", () => {
    const { rerender, container } = render(<LiveSectionPreview exampleId="map" />);
    const map = screen.getByRole("button", { name: /load location map/i });
    expect(map.matches(":disabled")).toBe(true);
    map.click();
    expect(container.querySelector("iframe")).toBeNull();
    rerender(<LiveSectionPreview exampleId="youtube" />);
    const youtube = screen.getByRole("button", { name: /load youtube video/i });
    expect(youtube.matches(":disabled")).toBe(true);
    youtube.click();
    expect(container.querySelector("iframe")).toBeNull();
    rerender(<LiveSectionPreview exampleId="video" />);
    expect(container.querySelector("video")).toBeNull();
    rerender(<LiveSectionPreview exampleId="contact-form" />);
    expect(container.querySelector("form")).toBeNull();
  });
});
