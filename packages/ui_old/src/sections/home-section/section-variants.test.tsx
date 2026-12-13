import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { getSectionRenderers } from "@shared/types";

import { createSectionExample } from "../live-section-preview/section-example";
import { HomePreviewThemeProvider } from "./preview-theme";
import { SectionVariantPreview } from "./section-variants";

describe("SectionVariantPreview", () => {
  afterEach(cleanup);

  it("offers the supported layouts and keeps the content when switching", () => {
    render(
      <HomePreviewThemeProvider>
        <SectionVariantPreview exampleId="timeline" label="Section layout" />
      </HomePreviewThemeProvider>,
    );

    const layouts = within(screen.getByRole("radiogroup", { name: "Section layout" }));
    expect(layouts.getAllByRole("radio")).toHaveLength(getSectionRenderers("timeline").length);
    expect(layouts.getByRole("radio", { checked: true, name: "Timeline" })).toBeTruthy();

    const example = createSectionExample("timeline").section;
    for (const name of ["Timeline", "List"]) {
      fireEvent.click(layouts.getByRole("radio", { name }));
      expect(layouts.getByRole("radio", { checked: true, name })).toBeTruthy();
      const preview = within(screen.getByRole("region", { name: example.title }));
      for (const { body, period, title } of example.items) {
        expect(preview.getAllByText(title)).toHaveLength(1);
        if (period) expect(preview.getAllByText(period)).toHaveLength(1);
        if (body) expect(preview.getAllByText(body)).toHaveLength(1);
      }
    }
  });

  it("wears the shared demo theme", () => {
    render(
      <HomePreviewThemeProvider>
        <SectionVariantPreview exampleId="faq" label="Section layout" />
      </HomePreviewThemeProvider>,
    );
    const frame = document.querySelector("[data-portfolio-theme]");
    expect(frame?.getAttribute("data-portfolio-theme")).toBe("studio");
    expect(frame?.getAttribute("data-preview-accent")).toBe("cyan");
  });
});
