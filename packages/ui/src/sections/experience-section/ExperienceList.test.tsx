// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { ExperienceWithCompanyProjectAndSkills } from "@shared/lib/types";

import { ExperienceList } from "./ExperienceList";

const timestamp = "2025-06-01T12:00:00Z";

function experience(
  id: string,
  companyName: string,
  achievement: string,
  startedAt: string,
  finishedAt: string | null,
): ExperienceWithCompanyProjectAndSkills {
  return {
    achievements: [achievement],
    company: {
      created_at: timestamp,
      id: `${id}-company`,
      link: "https://example.com",
      name: companyName,
      updated_at: timestamp,
    },
    companyId: `${id}-company`,
    createdAt: timestamp,
    finishedAt,
    id,
    projects: [],
    role: "Product designer",
    startedAt,
    updatedAt: timestamp,
  };
}

const roles = [
  experience("north", "North Press", "Printed the field guide.", "2021-02-01", "2023-05-01"),
  experience("harbor", "Harbor Library", "Archived the catalog.", "2019-04-01", "2021-01-01"),
  experience("atlas", "Atlas Studio", "Shipped the archive.", "2023-06-01", null),
];

describe("ExperienceList", () => {
  afterEach(cleanup);

  it("sorts latest first, opens it by default, and labels every tab with company and date", () => {
    render(<ExperienceList experiences={roles} />);

    const folders = Array.from(screen.getByRole("list", { name: "Experience folders" }).children);
    expect(
      screen.getByRole("list", { name: "Experience folders" }).getAttribute("data-direction"),
    ).toBe("vertical");
    expect(folders).toHaveLength(3);
    expect(folders.map((folder) => folder.querySelector("button")?.textContent)).toEqual([
      expect.stringContaining("Atlas Studio"),
      expect.stringContaining("North Press"),
      expect.stringContaining("Harbor Library"),
    ]);
    expect(folders[0]?.querySelector("button")?.textContent).toMatch(/2023/);
    expect(folders[0]?.getAttribute("data-active")).toBe("true");
    // Newest is selected; tabs stay in fixed chronological positions.
    expect(folders[0]?.getAttribute("style")).toContain("--folder-index: 2");
    expect(folders[1]?.getAttribute("style")).toContain("--folder-index: 1");
    expect(folders[2]?.getAttribute("style")).toContain("--folder-index: 0");
    expect(folders[1]?.getAttribute("data-active")).toBe("false");
    expect(screen.getByText("Shipped the archive.")).toBeTruthy();
    expect(screen.queryByText("Printed the field guide.")).toBeNull();
  });

  it("moves the clicked vertical header to the front slot above its details", () => {
    render(<ExperienceList experiences={roles} />);
    const north = screen.getByRole("button", { name: /North Press/ });
    const harbor = screen.getByRole("button", { name: /Harbor Library/ });
    const atlas = screen.getByRole("button", { name: /Atlas Studio/ });

    fireEvent.click(north);
    expect(north.getAttribute("aria-expanded")).toBe("true");
    expect(north.closest("li")?.getAttribute("style")).toContain(
      "--folder-index: 2; --folder-layer: 4",
    );
    expect(atlas.closest("li")?.getAttribute("style")).toContain(
      "--folder-index: 1; --folder-layer: 2",
    );
    expect(atlas.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByText("Printed the field guide.")).toBeTruthy();
    expect(screen.queryByText("Shipped the archive.")).toBeNull();

    fireEvent.click(harbor);
    expect(harbor.getAttribute("aria-expanded")).toBe("true");
    expect(harbor.closest("li")?.getAttribute("style")).toContain(
      "--folder-index: 2; --folder-layer: 4",
    );
    expect(north.closest("li")?.getAttribute("style")).toContain(
      "--folder-index: 0; --folder-layer: 1",
    );
    expect(screen.getByText("Archived the catalog.")).toBeTruthy();

    fireEvent.click(atlas);
    expect(atlas.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Shipped the archive.")).toBeTruthy();
  });

  it("keeps the current folder open when another tab is hovered or focused", () => {
    render(<ExperienceList experiences={roles} />);
    const north = screen.getByRole("button", { name: /North Press/ });
    const harbor = screen.getByRole("button", { name: /Harbor Library/ });
    const atlas = screen.getByRole("button", { name: /Atlas Studio/ });

    fireEvent(
      north,
      Object.assign(new MouseEvent("pointerover", { bubbles: true }), { pointerType: "mouse" }),
    );
    expect(north.getAttribute("aria-expanded")).toBe("false");

    fireEvent.focus(harbor);
    expect(harbor.getAttribute("aria-expanded")).toBe("false");
    expect(atlas.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Shipped the archive.")).toBeTruthy();
  });

  it("restores the latest experience and the original stack order from the reset button", () => {
    render(<ExperienceList experiences={roles} />);
    const atlas = screen.getByRole("button", { name: /Atlas Studio/ });
    const harbor = screen.getByRole("button", { name: /Harbor Library/ });

    fireEvent.click(harbor);
    fireEvent.click(screen.getByRole("button", { name: "Reset experience order" }));

    expect(atlas.getAttribute("aria-expanded")).toBe("true");
    expect(harbor.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByText("Shipped the archive.")).toBeTruthy();
    expect(harbor.closest("li")?.style.getPropertyValue("--folder-index")).toBe("0");
  });

  it("supports a horizontal folder stack", () => {
    render(<ExperienceList direction="horizontal" experiences={roles} />);
    expect(
      screen.getByRole("list", { name: "Experience folders" }).getAttribute("data-direction"),
    ).toBe("horizontal");
    for (const folder of screen.getByRole("list", { name: "Experience folders" }).children) {
      expect(folder.getAttribute("data-direction")).toBe("horizontal");
    }
  });

  it("does not mutate the caller's experience order", () => {
    const input = [...roles];
    render(<ExperienceList experiences={input} />);
    expect(input.map(({ id }) => id)).toEqual(["north", "harbor", "atlas"]);
  });
});
