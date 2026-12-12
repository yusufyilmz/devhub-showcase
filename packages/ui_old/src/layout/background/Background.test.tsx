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

  it("offers a plain Platform gradient without decorative artwork", () => {
    const { getByTestId } = render(<Background data-testid="surface" gradient="platform" />);
    const surface = getByTestId("surface");
    expect(surface.classList.contains("bg-[image:var(--platform-background-gradient)]")).toBe(true);
    expect(surface.querySelector("[data-background-effect]")).toBeNull();
  });

  it("renders the optional Milky Way as decorative artwork without adding a gradient", () => {
    const { container } = render(<Background effect="milky-way" />);
    const artwork = container.querySelector('[data-background-effect="milky-way"]');
    expect(artwork?.getAttribute("aria-hidden")).toBe("true");
    expect(artwork?.querySelectorAll("ellipse")).toHaveLength(3);
    expect(artwork?.querySelectorAll("circle")).toHaveLength(6);
    expect(
      container.firstElementChild?.classList.contains(
        "bg-[image:var(--platform-background-gradient)]",
      ),
    ).toBe(false);
  });

  it("keeps the effect, image, pattern, and overlay as independent decoration", () => {
    const { getByRole, getByTestId } = render(
      <Background
        data-testid="surface"
        effect="aurora"
        gradient="primary"
        image="topo"
        overlay="medium"
        pattern="dots"
      >
        <button type="button">Continue</button>
      </Background>,
    );

    const surface = getByTestId("surface");
    const decoration = Array.from(surface.querySelectorAll(":scope > [aria-hidden=true]"));
    expect(
      decoration.map((layer) =>
        ["effect", "image", "pattern", "overlay"]
          .map((kind) => layer.getAttribute(`data-background-${kind}`))
          .find(Boolean),
      ),
    ).toEqual(["aurora", "topo", "dots", "medium"]);
    expect(surface.classList.contains("from-primary")).toBe(true);
    expect(surface.lastElementChild).toBe(getByRole("button", { name: "Continue" }));
  });
});
