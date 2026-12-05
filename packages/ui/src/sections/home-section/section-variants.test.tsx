import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { getSectionRenderers } from "@shared/config";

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

    const previewName = "Project milestones";
    const content = screen.getByRole("region", { name: previewName }).textContent;
    fireEvent.click(layouts.getByRole("radio", { name: "List" }));

    expect(layouts.getByRole("radio", { checked: true, name: "List" })).toBeTruthy();
    expect(screen.getByRole("region", { name: previewName }).textContent).toBe(content);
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
