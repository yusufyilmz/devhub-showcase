// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ArrowLeft, GitHubIcon, LinkedInIcon, LoaderCircle } from "./index";

function svg(element: React.ReactElement) {
  const icon = render(element).container.querySelector("svg");
  if (!icon) throw new Error("no svg rendered");
  return icon;
}

describe("icons", () => {
  afterEach(cleanup);

  it("re-exports lucide glyphs with their source grid, stroke and size", () => {
    const icon = svg(<ArrowLeft />);
    expect(icon.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(icon.getAttribute("stroke")).toBe("currentColor");
    expect(icon.getAttribute("stroke-width")).toBe("2");
    expect(icon.getAttribute("width")).toBe("24");
    expect(icon.getAttribute("aria-hidden")).toBe("true");
    expect(svg(<LoaderCircle size={16} strokeWidth={1.5} />).getAttribute("stroke-width")).toBe(
      "1.5",
    );
  });

  describe.each([
    ["GitHubIcon", GitHubIcon],
    ["LinkedInIcon", LinkedInIcon],
  ])("%s", (_name, Brand) => {
    it("behaves like a lucide glyph, outlined as in the Figma master", () => {
      const icon = svg(<Brand />);
      expect(icon.getAttribute("viewBox")).toBe("0 0 24 24");
      expect(icon.getAttribute("fill")).toBe("none");
      expect(icon.getAttribute("stroke")).toBe("currentColor");
      expect(icon.getAttribute("stroke-width")).toBe("2");
      expect(icon.getAttribute("width")).toBe("24");
      expect(icon.getAttribute("aria-hidden")).toBe("true");
    });

    it("keeps consumer size, stroke, class and accessibility overrides", () => {
      const icon = svg(<Brand aria-label="Profile" className="size-4" size={32} strokeWidth={1} />);
      expect(icon.getAttribute("width")).toBe("32");
      expect(icon.getAttribute("height")).toBe("32");
      expect(icon.getAttribute("stroke-width")).toBe("1");
      expect(icon.classList.contains("size-4")).toBe(true);
      expect(icon.getAttribute("aria-hidden")).toBeNull();
      expect(icon.getAttribute("aria-label")).toBe("Profile");
    });
  });
});
