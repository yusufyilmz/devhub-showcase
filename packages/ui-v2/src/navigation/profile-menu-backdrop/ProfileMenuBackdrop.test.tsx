// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ProfileMenuBackdrop } from "./ProfileMenuBackdrop";

describe("ProfileMenuBackdrop", () => {
  afterEach(cleanup);

  it("is decorative and hidden from assistive technology", () => {
    const { container } = render(<ProfileMenuBackdrop />);
    const backdrop = container.querySelector("[data-slot='profile-menu-backdrop']");
    expect(backdrop?.getAttribute("aria-hidden")).toBe("true");
    expect(backdrop?.className).toContain("pointer-events-none");
  });

  it("fades a theme wash from the top", () => {
    const { container } = render(<ProfileMenuBackdrop />);
    expect(container.innerHTML).toContain("bg-radial-[ellipse_80%_100%_at_top]");
    expect(container.innerHTML).toContain("from-primary/36");
  });
});
