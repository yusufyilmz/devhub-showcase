import { describe, expect, it } from "vitest";

import { initialsIconSvg } from "./initials-icon-svg";

describe("initialsIconSvg", () => {
  it("escapes every value it puts into the markup", () => {
    const svg = initialsIconSvg({ color: `"><x`, initials: "<&", title: "</title><script>" });
    expect(svg).not.toContain("<script>");
    expect(svg).not.toContain(`"><x`);
    expect(svg).toContain("&lt;&amp;");
  });
});
