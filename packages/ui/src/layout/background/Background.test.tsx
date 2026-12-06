// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Background } from "./Background";

describe("Background", () => {
  afterEach(cleanup);

  it("stacks decorative layers under accessible content and applies the mask to the layers", () => {
    const { container, getByRole } = render(
      <Background
        dots={{ size: "20px" }}
        gradient={{ colorStart: "var(--primary)" }}
        grid={{ display: false }}
        lines={{ angle: 35 }}
        mask={{ radius: "12rem", x: 25 }}
      >
        <button type="button">Continue</button>
      </Background>,
    );

    const decoration = container.querySelector<HTMLElement>("[data-background-layers]");
    expect(decoration?.getAttribute("aria-hidden")).toBe("true");
    expect(decoration?.style.getPropertyValue("--background-mask-x")).toBe("25%");
    expect(decoration?.style.getPropertyValue("--background-mask-radius")).toBe("12rem");
    expect(
      Array.from(decoration?.children ?? [], (layer) =>
        layer.getAttribute("data-background-layer"),
      ),
    ).toEqual(["gradient", "lines", "dots"]);
    expect(decoration?.contains(getByRole("button", { name: "Continue" }))).toBe(false);
  });

  it("renders existing gradient presets without adding a decorative layer", () => {
    const { container } = render(<Background gradient="sunset" />);
    expect(container.firstElementChild?.classList.contains("from-orange-400")).toBe(true);
    expect(container.querySelector("[data-background-layers]")).toBeNull();
  });
});
