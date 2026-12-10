// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PublishedSources } from "./PublishedSources";

describe("PublishedSources", () => {
  afterEach(cleanup);

  it("lists the source links in a named navigation rail", () => {
    render(
      <PublishedSources>
        <a href="/projects/one">Project one</a>
        <a href="/about">About</a>
      </PublishedSources>,
    );
    const rail = screen.getByRole("navigation", { name: "Published sources" });
    expect(rail.querySelectorAll("a")).toHaveLength(2);
  });

  it("renders nothing when there are no links", () => {
    const { container } = render(<PublishedSources />);
    expect(container.innerHTML).toBe("");
  });
});
