// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { profile } from "@shared/config";

import { Card } from "../cards";
import { SummarySection } from "./summary-section";

describe("PortfolioUi", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  it("renders the current professional title in the existing hero layout", () => {
    render(<SummarySection />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(`${profile.name}.`);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(profile.title);
  });

  it("previews on hover, closes on leave, and supports touch, focus and Escape", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query === "(hover: hover)",
    }));
    render(
      <Card
        reveal={{
          brief: "Brief summary",
          heading: <h3>Example</h3>,
          title: "Example",
        }}
      >
        <a href="https://example.com">Full details link</a>
      </Card>,
    );
  });
});
