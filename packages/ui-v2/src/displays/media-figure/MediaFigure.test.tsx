// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MediaFigure } from "./MediaFigure";

describe("MediaFigure", () => {
  afterEach(cleanup);

  it("wraps the media in a figure with its caption", () => {
    const { container } = render(
      <MediaFigure caption="A closer look at the work.">
        <span aria-label="Atlas artwork" role="img" />
      </MediaFigure>,
    );

    expect(container.querySelector("figure")).toBeTruthy();
    expect(container.querySelector("figcaption")?.textContent).toBe("A closer look at the work.");
    expect(screen.getByRole("img", { name: "Atlas artwork" })).toBeTruthy();
  });

  it("omits the caption element when no caption is given", () => {
    const { container } = render(
      <MediaFigure>
        <p>Media</p>
      </MediaFigure>,
    );

    expect(container.querySelector("figcaption")).toBeNull();
  });
});
