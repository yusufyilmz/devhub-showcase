// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { demoProps } from "../../__mocks__/portfolio.fixtures";
import { PortfolioPreview } from "./PortfolioPreview";

describe("PortfolioPreview", () => {
  afterEach(() => {
    cleanup();
  });
  it("switches the example between portfolio and PDF with labelled tabs and keyboard navigation", async () => {
    render(<PortfolioPreview {...demoProps} />);
    const portfolio = screen.getByRole("tab", { name: "Portfolio" });
    const cv = screen.getByRole("tab", { name: "CV" });
    const portfolioPanel = screen.getByRole("tabpanel");
    const portfolioPanelId = portfolioPanel.id;
    expect(portfolio.getAttribute("aria-controls")).toBe(portfolioPanelId);
    expect(cv.getAttribute("aria-controls")).not.toBe(portfolioPanelId);
    expect(portfolio.getAttribute("aria-selected")).toBe("true");
    portfolio.focus();
    fireEvent.keyDown(portfolio, { key: "ArrowRight" });
    await waitFor(() => expect(cv.getAttribute("aria-selected")).toBe("true"));
    expect(document.activeElement).toBe(cv);
    expect(screen.getByRole("tabpanel").getAttribute("aria-labelledby")).toBe(cv.id);
    expect(screen.getByText("YOUR DOWNLOADABLE CV")).toBeTruthy();
    fireEvent.keyDown(cv, { key: "Home" });
    await waitFor(() => expect(portfolio.getAttribute("aria-selected")).toBe("true"));
    expect(document.activeElement).toBe(portfolio);
    fireEvent.click(screen.getByRole("button", { name: /Preview your CV/ }));
    expect(cv.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(cv);
  });
  it("previews accent choices without navigation or modifying a portfolio", () => {
    const { container } = render(<PortfolioPreview {...demoProps} />);
    const violet = screen.getByRole("button", { name: "Preview in violet" });
    fireEvent.click(violet);
    expect(violet.getAttribute("aria-pressed")).toBe("true");
    expect(
      screen.getByRole("button", { name: "Preview in cyan" }).getAttribute("aria-pressed"),
    ).toBe("false");
    expect(
      container.querySelector("[data-preview-accent]")?.getAttribute("data-preview-accent"),
    ).toBe("violet");
  });
  it("previews every portfolio theme from the accent row", () => {
    const { container } = render(<PortfolioPreview {...demoProps} />);
    const preview = container.querySelector("[data-portfolio-theme]");
    expect(preview?.getAttribute("data-portfolio-theme")).toBe("studio");
    for (const name of ["Paper", "Graphite", "Bloom", "Studio"]) {
      const theme = screen.getByRole("button", { name: `Preview the ${name} theme` });
      fireEvent.click(theme);
      expect(theme.getAttribute("aria-pressed")).toBe("true");
      expect(preview?.getAttribute("data-portfolio-theme")).toBe(name.toLowerCase());
    }
    expect(
      screen.getByRole("button", { name: "Preview in cyan" }).getAttribute("aria-pressed"),
    ).toBe("true");
  });
});
