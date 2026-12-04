// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { getSectionRenderers } from "@shared/config";

import { HomePreviewThemeProvider } from "./preview-theme";
import { SectionVariantPreview } from "./section-variants";

describe("SectionVariantPreview", () => {
  afterEach(cleanup);

  it("offers the supported layouts and keeps the content when switching", () => {
    const renderers = getSectionRenderers("timeline");
    render(
      <HomePreviewThemeProvider>
        <SectionVariantPreview exampleId="timeline" label="Section layout" />
      </HomePreviewThemeProvider>,
    );
    const group = screen.getByRole("group", { name: "Section layout" });
    expect(group.querySelectorAll("[role=radio]")).toHaveLength(renderers.length);
    const before = document.querySelector("[data-portfolio-theme]")?.textContent;
    const next = renderers[1];
    if (next)
      fireEvent.click(screen.getByRole("radio", { name: new RegExp(next.replace("-", " "), "i") }));
    expect(document.querySelector("[data-portfolio-theme]")?.textContent).toBe(before);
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
