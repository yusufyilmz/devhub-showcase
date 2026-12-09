import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { StudioButton } from "./StudioButton";

describe("StudioButton", () => {
  it("preserves native form-submit defaults and explicit control types for unstyled skins", () => {
    render(
      <>
        <StudioButton variant="unstyled">Save</StudioButton>
        <StudioButton type="button" variant="unstyled">
          Cancel
        </StudioButton>
      </>,
    );
    expect(screen.getByRole("button", { name: "Save" }).getAttribute("type")).toBe("submit");
    expect(screen.getByRole("button", { name: "Cancel" }).getAttribute("type")).toBe("button");
    expect(screen.getByRole("button", { name: "Save" }).className).not.toContain("ui-button");
  });
  afterEach(cleanup);
  it("uses md by default and applies sizes to both Studio and standard styles", () => {
    render(
      <>
        <StudioButton>Default Studio</StudioButton>
        <StudioButton size="md">Medium Studio</StudioButton>
        <StudioButton size="sm" variant="subtle">
          Small Studio
        </StudioButton>
        <StudioButton size="lg">Large Studio</StudioButton>
        <StudioButton size="xl">Extra Large Studio</StudioButton>
        <StudioButton size="xl" variant="outline">
          Extra Large Outline
        </StudioButton>
      </>,
    );
    const button = (name: string) => screen.getByRole("button", { name });
    expect(button("Default Studio").className).toBe(button("Medium Studio").className);
    expect(button("Small Studio").classList.contains("min-h-10")).toBe(true);
    expect(button("Small Studio").classList.contains("min-h-[46px]")).toBe(false);
    expect(button("Large Studio").classList.contains("min-h-[52px]")).toBe(true);
    expect(button("Extra Large Studio").classList.contains("min-h-[60px]")).toBe(true);
    expect(button("Extra Large Outline").classList.contains("h-10")).toBe(true);
    expect(button("Extra Large Outline").classList.contains("h-9")).toBe(false);
  });

  it("preserves anchor attributes and handlers used by page actions", () => {
    const click = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    render(
      <StudioButton
        aria-label="Open portfolio"
        href="/demo"
        onClick={click}
        rel="noopener noreferrer"
        target="_blank"
      >
        Open
      </StudioButton>,
    );
    const link = screen.getByRole("link", { name: "Open portfolio" });
    expect(link.getAttribute("target")).toBe("_blank");
    fireEvent.click(link);
    expect(click).toHaveBeenCalledOnce();
  });
  it("removes navigation and handlers from disabled link actions", () => {
    const click = vi.fn();
    render(
      <StudioButton disabled href="/demo" onClick={click}>
        Unavailable
      </StudioButton>,
    );
    const link = screen.getByText("Unavailable");
    expect(link.hasAttribute("href")).toBe(false);
    expect(link.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(link);
    expect(click).not.toHaveBeenCalled();
  });
  it("uses the same loading state for native actions and links", () => {
    const click = vi.fn();
    const { rerender } = render(
      <StudioButton fullWidth loading loadingLabel="Loading..." onClick={click}>
        Save
      </StudioButton>,
    );
    const button = screen.getByRole("button", { name: "Loading..." }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.className).toContain("w-full");
    expect(button.querySelector('[data-icon="inline-start"] svg')).not.toBeNull();
    fireEvent.click(button);

    rerender(
      <StudioButton href="/demo" loading loadingLabel="Loading..." onClick={click}>
        Open
      </StudioButton>,
    );
    const link = screen.getByText("Loading...");
    expect(link.getAttribute("href")).toBeNull();
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.getAttribute("aria-busy")).toBe("true");
    fireEvent.click(link);
    expect(click).not.toHaveBeenCalled();
  });
  it("keeps a slotted link inert while loading", () => {
    const click = vi.fn();
    render(
      <StudioButton asChild loading loadingLabel="Loading...">
        <a href="/demo" onClick={click}>
          Open
        </a>
      </StudioButton>,
    );
    const pending = screen.getByRole("button", { name: "Loading..." }) as HTMLButtonElement;
    expect(pending.getAttribute("aria-busy")).toBe("true");
    expect(pending.disabled).toBe(true);
    expect(screen.queryByRole("link")).toBeNull();
    fireEvent.click(pending);
    expect(click).not.toHaveBeenCalled();
  });
  it("uses semantic colors with standard button variants", () => {
    render(
      <StudioButton colorScheme="danger" variant="secondary">
        Remove
      </StudioButton>,
    );
    const button = screen.getByRole("button", { name: "Remove" });
    expect(button.className).toContain("border-destructive/30");
    expect(button.getAttribute("data-variant")).toBe("secondary");
  });
  it("sets the cursor from the button state", () => {
    render(
      <>
        <StudioButton>Submit</StudioButton>
        <StudioButton aria-busy>Saving...</StudioButton>
        <StudioButton disabled>Confirm</StudioButton>
      </>,
    );
    expect(screen.getByRole("button", { name: "Submit" }).className).toContain("cursor-pointer");
    expect(screen.getByRole("button", { name: "Saving..." }).className).toContain(
      "cursor-progress",
    );
    expect(screen.getByRole("button", { name: "Confirm" }).className).toContain(
      "cursor-not-allowed",
    );
  });
  it("styles the slotted link itself without nesting interactive controls", () => {
    render(
      <StudioButton asChild variant="outline">
        <a href="/demo">View work</a>
      </StudioButton>,
    );
    const link = screen.getByRole("link", { name: "View work" });
    expect(link.dataset.slot).toBe("button");
    expect(screen.queryByRole("button")).toBeNull();
  });
});
