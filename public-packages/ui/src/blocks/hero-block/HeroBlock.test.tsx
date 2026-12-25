// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { HeroBlock } from "./HeroBlock";

const visual = <div data-testid="preview" />;

describe("HeroBlock", () => {
  afterEach(() => {
    cleanup();
    document.documentElement.removeAttribute("data-animation");
  });

  it("names the section with its heading", () => {
    render(<HeroBlock headingId="intro" headingLevel="h1" title="Mira Vale" />);
    expect(screen.getByRole("region", { name: "Mira Vale" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 1 }).id).toBe("intro");
  });

  it("aligns left by default and accepts another alignment", () => {
    const { rerender } = render(<HeroBlock headingId="intro" title="Title" />);
    expect(screen.getByRole("region").dataset.alignment).toBe("left");
    rerender(<HeroBlock alignment="right" headingId="intro" title="Title" />);
    expect(screen.getByRole("region").dataset.alignment).toBe("right");
  });

  it.each(["hero-centered", "hero-cinematic"] as const)("always centers %s", (layout) => {
    render(<HeroBlock alignment="right" headingId="intro" layout={layout} title="Title" />);
    expect(screen.getByRole("region").dataset.alignment).toBe("center");
  });

  it("frames the visual only in the centered layout", () => {
    const { container, rerender } = render(
      <HeroBlock headingId="intro" layout="hero-centered" title="Title" visual={visual} />,
    );
    expect(screen.getByTestId("preview").parentElement?.className).toBe("hero-centered-preview");
    rerender(<HeroBlock headingId="intro" layout="hero-centered" title="Title" />);
    expect(container.querySelector(".hero-centered-preview")).toBeNull();
    rerender(<HeroBlock headingId="intro" title="Title" visual={visual} />);
    expect(container.querySelector(".hero-centered-preview")).toBeNull();
  });

  it("places background media only in the cinematic layout", () => {
    const background = {
      media: { kind: "image", overlay: "soft", position: "center", url: "/cover.png" },
    } as const;
    const { container, rerender } = render(
      <HeroBlock background={background} headingId="intro" layout="hero-cinematic" title="Title" />,
    );
    expect(container.querySelector("img")?.getAttribute("src")).toBe("/cover.png");
    rerender(<HeroBlock background={background} headingId="intro" title="Title" />);
    expect(container.querySelector("img")).toBeNull();
  });

  it("draws decorative orbit rings unless the orbit layout gets its own visual", () => {
    const { container, rerender } = render(
      <HeroBlock headingId="intro" headingLevel="h1" layout="hero-orbit" title="Title" />,
    );
    expect(screen.getByRole("region", { name: "Title" }).dataset.sectionLayout).toBe("hero-orbit");
    expect(container.querySelector(".hero-orbit")?.getAttribute("aria-hidden")).toBe("true");

    rerender(<HeroBlock headingId="intro" layout="hero-orbit" title="Title" visual={visual} />);
    expect(container.querySelector(".hero-orbit")).toBeNull();
    expect(screen.getByTestId("preview")).toBeTruthy();
  });

  it("lights the orbit hero with a folded plane instead of the aurora when asked", () => {
    const { container, rerender } = render(
      <HeroBlock headingId="intro" layout="hero-orbit" title="Title" />,
    );
    expect(container.querySelector('[data-background-effect="aurora"]')).not.toBeNull();
    expect(container.querySelector('[data-light="fold"]')).toBeNull();

    rerender(<HeroBlock headingId="intro" layout="hero-orbit" light="fold" title="Title" />);
    expect(container.querySelector('[data-background-effect="aurora"]')).toBeNull();
    expect(container.querySelector('[data-light="fold"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );
  });

  it.each([undefined, "hero-cinematic", "hero-orbit"] as const)(
    "types phrases in the heading with a pause control (%s)",
    (layout) => {
      render(
        <HeroBlock headingId="intro" layout={layout} phrases={["sites", "CVs"]} title="Build" />,
      );
      expect(screen.getByRole("heading", { level: 2 }).textContent).toContain("sites, CVs");
      fireEvent.click(screen.getByRole("button", { name: "Pause headline" }));
      expect(screen.getByRole("button", { name: "Play headline" })).toBeTruthy();
    },
  );

  it.each([undefined, "hero-orbit"] as const)(
    "paints the typed line with the theme gradient (%s)",
    (layout) => {
      render(
        <HeroBlock headingId="intro" layout={layout} phrases={["sites", "CVs"]} title="Build" />,
      );
      const line = screen.getByRole("heading", { level: 2 }).querySelector(":scope > span");
      expect(line?.className).toContain("bg-clip-text");
    },
  );

  it("names the pause control with the given labels", () => {
    render(
      <HeroBlock
        headingId="intro"
        phraseLabels={{ pause: "Durdur", play: "Oynat" }}
        phrases={["a", "b"]}
        title="Build"
      />,
    );
    expect(screen.getByRole("button", { name: "Durdur" })).toBeTruthy();
  });

  it("has no pause control when nothing moves", () => {
    const { rerender } = render(<HeroBlock headingId="intro" title="Build" />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<HeroBlock headingId="intro" phrases={["sites"]} title="Build" />);
    expect(screen.queryByRole("button")).toBeNull();
    document.documentElement.setAttribute("data-animation", "none");
    cleanup();
    render(<HeroBlock headingId="intro" phrases={["sites", "CVs"]} title="Build" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
