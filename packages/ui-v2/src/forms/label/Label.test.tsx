// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Label } from "./Label";

describe("Label", () => {
  afterEach(cleanup);

  it("names its control through htmlFor", () => {
    render(
      <>
        <Label htmlFor="project-name">Project name</Label>
        <input id="project-name" />
      </>,
    );
    expect(screen.getByRole("textbox", { name: "Project name" })).toBeTruthy();
  });

  it("shows a decorative asterisk that is not part of the accessible name", () => {
    render(
      <>
        <Label htmlFor="project-name" required>
          Project name
        </Label>
        <input id="project-name" required />
      </>,
    );
    const marker = document.querySelector("[data-slot='label-required']");
    expect(marker?.textContent).toBe("*");
    expect(marker?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("textbox", { name: "Project name" })).toBeTruthy();
  });

  it("omits the asterisk when not required", () => {
    render(<Label>Project name</Label>);
    expect(document.querySelector("[data-slot='label-required']")).toBeNull();
  });

  it("keeps no default styling when unstyled", () => {
    render(
      <Label className="custom" unstyled>
        Plain
      </Label>,
    );
    const label = screen.getByText("Plain");
    expect(label.classList.contains("custom")).toBe(true);
    expect(label.classList.contains("font-medium")).toBe(false);
  });
});
