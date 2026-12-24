// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PortfolioSection } from "../portfolio-section";
import { SectionFrame } from "./SectionFrame";

describe("SectionFrame", () => {
  afterEach(cleanup);

  it("keeps the existing portfolio anchor and heading in one landmark", () => {
    render(
      <PortfolioSection sectionId="selected-work" title="Projects">
        <p>Public library</p>
      </PortfolioSection>,
    );
    const section = screen.getByRole("region", { name: "Projects" });
    expect(section.id).toBe("selected-work");
    expect(section.getAttribute("aria-labelledby")).toBe("selected-work-heading");
    expect(section.querySelector("section")).toBeNull();
    expect(section.querySelector(":scope > .section-content")?.textContent).toBe("Public library");
    expect(section.querySelector("[data-slot='background']")).toBeNull();
  });

  it("preserves authored layout attributes and hides the glow from assistive technology", () => {
    render(
      <SectionFrame
        backgroundEffect="glow"
        context="composed"
        heading={<h2 id="story-heading">Story</h2>}
        layout="editorial"
        sectionType="about"
        surface="card"
        width="reading"
      >
        <p>Our first year</p>
      </SectionFrame>,
    );
    const section = screen.getByRole("region", { name: "Story" });
    expect(section.dataset).toMatchObject({
      sectionContext: "composed",
      sectionEffect: "glow",
      sectionLayout: "editorial",
      sectionSurface: "card",
      sectionType: "about",
      sectionWidth: "reading",
    });
    const background = section.querySelector("[data-slot='background']");
    expect(background?.closest("[aria-hidden='true']")).toBeTruthy();
    expect(screen.getByText("Our first year").closest("[aria-hidden='true']")).toBeNull();
  });
});
