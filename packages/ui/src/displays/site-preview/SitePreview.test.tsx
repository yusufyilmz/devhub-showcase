// @vitest-environment jsdom

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SitePreview } from "./SitePreview";

describe("SitePreview", () => {
  it("requests a controlled view change once and waits for the host to apply it", () => {
    const onViewChange = vi.fn();
    const props = {
      address: "example.com",
      cv: "CV content",
      onViewChange,
      portfolio: "Portfolio content",
    };
    const { rerender } = render(<SitePreview {...props} view="portfolio" />);
    const cv = screen.getByRole("tab", { name: "CV" });

    fireEvent.mouseDown(cv, { button: 0 });

    expect(onViewChange).toHaveBeenCalledExactlyOnceWith("cv");
    expect(screen.getByRole("tabpanel", { name: "Portfolio" }).textContent).toBe(
      "Portfolio content",
    );
    rerender(<SitePreview {...props} view="cv" />);
    expect(screen.getByRole("tabpanel", { name: "CV" }).textContent).toBe("CV content");
  });
});
