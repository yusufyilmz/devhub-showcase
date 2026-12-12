// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StudioButton } from "./StudioButton";

describe("StudioButton", () => {
  afterEach(cleanup);

  it("is static by default: no shimmer, no spotlight, classic appearance", () => {
    render(<StudioButton>Continue</StudioButton>);
    const button = screen.getByRole("button", { name: "Continue" });
    expect(button.getAttribute("data-appearance")).toBe("classic");
    expect(button.getAttribute("data-effect")).toBe("none");
    expect(button.classList.contains("motion-shimmer")).toBe(false);
  });

  it("adds the one-shot shimmer only on enabled, non-loading buttons", () => {
    const { rerender } = render(<StudioButton effect="shimmer">Continue</StudioButton>);
    expect(screen.getByRole("button").classList.contains("motion-shimmer")).toBe(true);

    rerender(
      <StudioButton disabled effect="shimmer">
        Continue
      </StudioButton>,
    );
    expect(screen.getByRole("button").classList.contains("motion-shimmer")).toBe(false);

    rerender(
      <StudioButton effect="shimmer" loading>
        Continue
      </StudioButton>,
    );
    expect(screen.getByRole("button").classList.contains("motion-shimmer")).toBe(false);
  });

  it("tracks the pointer for the spotlight effect", () => {
    render(<StudioButton effect="spotlight">Continue</StudioButton>);
    const button = screen.getByRole("button");
    expect(button.classList.contains("group/studio")).toBe(true);
    fireEvent.pointerMove(button, { clientX: 10, clientY: 4 });
    expect(button.style.getPropertyValue("--spot-x")).toBe("10px");
    expect(button.style.getPropertyValue("--spot-y")).toBe("4px");
  });

  it("uses a shimmering gradient only on the Luminous outline, keeping the base surface", () => {
    render(
      <StudioButton appearance="luminous" variant="secondary">
        Continue
      </StudioButton>,
    );
    const button = screen.getByRole("button");
    expect(button.classList.contains("bg-transparent")).toBe(true);
    const layer = button.querySelector('[aria-hidden="true"]');
    expect(layer?.className).toContain("[mask-composite:exclude]");
    // The outline shimmers: a bright arc circles it, and it stays still under reduced motion.
    expect(layer?.classList.contains("motion-luminous")).toBe(true);
  });

  it("uses the translucent card tint and medium backdrop blur for Glass", () => {
    render(
      <StudioButton appearance="glass" variant="secondary">
        Continue
      </StudioButton>,
    );
    const glass = screen.getByRole("button").querySelector('[aria-hidden="true"]');
    expect(glass?.classList.contains("bg-card/30")).toBe(true);
    expect(glass?.classList.contains("backdrop-blur-md")).toBe(true);
  });

  it("replaces the start icon with a spinner while loading and keeps the label", () => {
    render(
      <StudioButton loading loadingLabel="Working…" startIcon={<span>icon</span>}>
        Continue
      </StudioButton>,
    );
    expect(screen.queryByText("icon")).toBeNull();
    expect(screen.getByRole("button", { name: "Working…" })).toBeTruthy();
    expect(screen.getByRole("status")).toBeTruthy();
  });

  it("uses the large Studio sizes for primary and subtle, like the Figma master", () => {
    render(
      <>
        <StudioButton>Primary</StudioButton>
        <StudioButton variant="subtle">Subtle</StudioButton>
        <StudioButton variant="outline">Outline</StudioButton>
      </>,
    );
    const primary = screen.getByRole("button", { name: "Primary" });
    expect(primary.className).toContain("min-h-[46px]");
    expect(primary.className).toContain("font-semibold");
    expect(screen.getByRole("button", { name: "Subtle" }).className).toContain("bg-card");
    expect(screen.getByRole("button", { name: "Subtle" }).className).toContain("border-border/75");
    const outline = screen.getByRole("button", { name: "Outline" });
    expect(outline.className).toContain("h-8");
    expect(outline.className).not.toContain("min-h-[46px]");
  });

  it("keeps primary colour at reduced opacity when disabled or loading, but greys out other types", () => {
    const { rerender } = render(<StudioButton disabled>Save</StudioButton>);
    let classes = screen.getByRole("button").className;
    expect(classes).toContain("disabled:opacity-60");
    expect(classes).not.toContain("disabled:bg-muted");

    rerender(
      <StudioButton disabled variant="outline">
        Save
      </StudioButton>,
    );
    classes = screen.getByRole("button").className;
    expect(classes).toContain("disabled:bg-muted");
    expect(classes).not.toContain("disabled:opacity-60");
  });

  it("uses muted text for the text type and foreground text for links", () => {
    render(
      <>
        <StudioButton variant="text">Text</StudioButton>
        <StudioButton variant="link">Link</StudioButton>
      </>,
    );
    expect(screen.getByRole("button", { name: "Text" }).className).toContain(
      "text-muted-foreground",
    );
    const link = screen.getByRole("button", { name: "Link" }).className;
    expect(link).toContain("text-foreground");
    expect(link).not.toContain("text-primary");
  });

  it("applies the motion preset only to enabled buttons", () => {
    const { rerender } = render(<StudioButton motion="lift">Go</StudioButton>);
    const button = screen.getByRole("button");
    expect(button.getAttribute("data-motion")).toBe("lift");
    expect(button.classList.contains("motion-lift")).toBe(true);

    rerender(<StudioButton motion="glow">Go</StudioButton>);
    expect(screen.getByRole("button").getAttribute("data-motion")).toBe("glow");

    rerender(
      <StudioButton disabled motion="sweep">
        Go
      </StudioButton>,
    );
    expect(screen.getByRole("button").getAttribute("data-motion")).toBe("none");
  });

  it("keeps the loading spinner inside an unstyled button", () => {
    render(
      <StudioButton loading variant="unstyled">
        Raw
      </StudioButton>,
    );
    expect(screen.getByRole("button").classList.contains("relative")).toBe(true);
  });

  it("lets an unstyled button lay out its own children, so grid tiles work", () => {
    render(
      <StudioButton className="grid" variant="unstyled">
        <span data-testid="sample" />
        <span>Label</span>
      </StudioButton>,
    );
    expect(screen.getByTestId("sample").parentElement).toBe(screen.getByRole("button"));
  });

  it("leaves sizing and decoration to the caller when unstyled", () => {
    render(<StudioButton variant="unstyled">Raw</StudioButton>);
    const button = screen.getByRole("button");
    expect(button.getAttribute("data-variant")).toBe("unstyled");
    expect(button.classList.contains("motion-press")).toBe(false);
    expect(button.classList.contains("motion-shimmer")).toBe(false);
  });
});
