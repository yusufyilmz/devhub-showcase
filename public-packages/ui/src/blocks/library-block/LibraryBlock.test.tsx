// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { LibraryBlock } from "./LibraryBlock";

const stat = { caption: "PICK", label: "section types", note: "Mix them.", value: 12 };

describe("LibraryBlock", () => {
  afterEach(cleanup);

  it("highlights a way to start on hover", () => {
    const { container } = render(
      <LibraryBlock
        headingId="library"
        stat={stat}
        title="Sections"
        workflows={[
          {
            action: <a href="/start">Start</a>,
            description: "Bring your CV.",
            eyebrow: "CV",
            id: "cv",
            title: "Import",
          },
        ]}
      />,
    );
    expect(container.querySelector('[data-slot="card"][data-hover="lift"]')).toBeTruthy();
  });

  it("names the region and lays out the library before the ways to start", () => {
    render(
      <LibraryBlock
        headingId="library"
        stat={stat}
        title="Sections"
        workflows={[
          {
            action: <a href="/start">Start</a>,
            description: "Bring your CV.",
            eyebrow: "CV",
            id: "cv",
            title: "Import",
          },
        ]}
      >
        <p>Library</p>
      </LibraryBlock>,
    );
    const region = screen.getByRole("region", { name: "Sections" });
    expect(region.textContent?.indexOf("Library")).toBeLessThan(
      region.textContent?.indexOf("Bring your CV.") ?? 0,
    );
    expect(screen.getByRole("link", { name: "Start" })).toBeTruthy();
  });
});
