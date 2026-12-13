// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CardTextReveal } from "./CardTextReveal";

afterEach(cleanup);

describe("CardTextReveal", () => {
  it("keeps the text hidden until the toggle is pressed", () => {
    render(<CardTextReveal title="Why it matters">Revealed copy</CardTextReveal>);
    const toggle = screen.getByRole("button", { name: "Why it matters" });
    const region = document.getElementById(toggle.getAttribute("aria-controls") ?? "");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(region?.hasAttribute("hidden")).toBe(true);

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(region?.hasAttribute("hidden")).toBe(false);
    expect(screen.getByText("Revealed copy")).toBeTruthy();
  });

  it("starts open with defaultOpen and reports the state on the card", () => {
    const { container } = render(
      <CardTextReveal defaultOpen title="Open">
        Copy
      </CardTextReveal>,
    );
    expect(screen.getByRole("button", { name: "Open" }).getAttribute("aria-expanded")).toBe("true");
    expect(
      container.querySelector("[data-slot='card-text-reveal']")?.getAttribute("data-state"),
    ).toBe("open");
  });

  it("holds the state when state is given, and disables the toggle", () => {
    render(
      <CardTextReveal state="closed" title="Held">
        Copy
      </CardTextReveal>,
    );
    const toggle = screen.getByRole("button", { name: "Held" }) as HTMLButtonElement;
    expect(toggle.disabled).toBe(true);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });
});
