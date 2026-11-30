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

  it("brings a different folder to the front on hover, focus, or click", () => {
    render(<ExperienceList experiences={roles} />);
    const north = screen.getByRole("button", { name: /North Press/ });
    const harbor = screen.getByRole("button", { name: /Harbor Library/ });
    const atlas = screen.getByRole("button", { name: /Atlas Studio/ });

    fireEvent.pointerEnter(north, { pointerType: "mouse" });
    expect(north.getAttribute("aria-expanded")).toBe("true");
    // Selecting a folder does not move tabs beneath the cursor.
    expect(north.closest(".experience-folder")?.getAttribute("style")).toContain(
      "--folder-index: 1",
    );
    expect(atlas.closest(".experience-folder")?.getAttribute("style")).toContain(
      "--folder-index: 2",
    );
    expect(atlas.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByText("Printed the field guide.")).toBeTruthy();
    expect(screen.queryByText("Shipped the archive.")).toBeNull();

    fireEvent.focus(harbor);
    expect(harbor.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Archived the catalog.")).toBeTruthy();

    fireEvent.click(atlas);
    expect(atlas.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Shipped the archive.")).toBeTruthy();
  });

  it("keeps the selected folder stable while the pointer moves inside it", () => {
    render(<ExperienceList experiences={roles} />);
    const north = screen.getByRole("button", { name: /North Press/ });
    const harbor = screen.getByRole("button", { name: /Harbor Library/ });

    fireEvent.pointerEnter(north, { pointerType: "mouse" });
    fireEvent.pointerMove(harbor, { pointerType: "mouse" });
    expect(north.getAttribute("aria-expanded")).toBe("true");
    expect(harbor.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByText("Printed the field guide.")).toBeTruthy();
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
