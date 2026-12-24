// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CollectionFrame } from "./CollectionFrame";

describe("CollectionFrame", () => {
  afterEach(cleanup);

  it("uses the saved anchor, composition and layout with a host-supplied view", () => {
    render(
      <CollectionFrame
        section={{
          composition: "gallery",
          id: "custom-library",
          options: { alignment: "center", columns: 2, description: "Selected work" },
          title: "Library research",
        }}
        type="projects"
        view="projects"
      >
        <p>Reservation flow</p>
      </CollectionFrame>,
    );

    const region = screen.getByRole("region", { name: "Library research" });
    expect(region.id).toBe("custom-library");
    expect(region.classList.contains("composition-gallery")).toBe(true);
    expect(region.classList.contains("section-view-projects")).toBe(true);
    expect(region.dataset).toMatchObject({
      alignment: "center",
      columns: "2",
      sectionType: "projects",
    });
    expect(Array.from(region.children, (node) => node.textContent)).toEqual([
      "Library research",
      "Selected work",
      "Reservation flow",
    ]);
  });
});
