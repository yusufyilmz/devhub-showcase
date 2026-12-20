// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { applyPortfolioTemplate, portfolioTemplates } from "@internal/config";
import { profile } from "@internal/types";

import { PortfolioLayoutEditor, TemplatePicker } from "./TemplatePicker";

describe("template selection", () => {
  afterEach(cleanup);
  it("applies the same curated composition and keeps the existing preview URL", () => {
    const template = portfolioTemplates[0];
    if (!template) throw new Error("Missing portfolio template");
    const onChange = vi.fn();
    render(<PortfolioLayoutEditor onChange={onChange} profile={profile} />);

    fireEvent.click(screen.getByRole("button", { name: `Use ${template.id} template` }));

    expect(onChange).toHaveBeenCalledWith(applyPortfolioTemplate(profile, template.id));
    expect(screen.getAllByRole("link", { name: /Preview/ })[0]?.getAttribute("href")).toBe(
      `/portfolios/examples/${template.example}`,
    );
  });

  it("previews separately and changes only presentation after explicit selection", () => {
    const onChange = vi.fn();
    render(<TemplatePicker onChange={onChange} profile={profile} />);
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getAllByRole("link", { name: /Preview/ })).toHaveLength(9);
    fireEvent.click(screen.getByRole("button", { name: "Use photographer template" }));
    expect(onChange.mock.calls[0]?.[0].projects).toBe(profile.projects);
    expect(onChange.mock.calls[0]?.[0].cvLayout).toBe(profile.cvLayout);
    expect(onChange.mock.calls[0]?.[0].sectionSettings.projects.renderer).toBe("project-carousel");
  });
});
