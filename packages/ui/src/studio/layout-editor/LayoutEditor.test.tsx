// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { applyPortfolioTemplate, portfolioTemplates } from "@shared/config";
import { profile } from "@shared/types";

import { LayoutEditor } from "./LayoutEditor";

describe("LayoutEditor", () => {
  afterEach(cleanup);

  it("applies the same curated composition and keeps the existing preview URL", () => {
    const template = portfolioTemplates[0];
    if (!template) throw new Error("Missing portfolio template");
    const onChange = vi.fn();
    render(<LayoutEditor onChange={onChange} profile={profile} />);

    fireEvent.click(screen.getByRole("button", { name: `Use ${template.id} template` }));

    expect(onChange).toHaveBeenCalledWith(applyPortfolioTemplate(profile, template.id));
    expect(screen.getAllByRole("link", { name: /Preview/ })[0]?.getAttribute("href")).toBe(
      `/portfolios/examples/${template.example}`,
    );
  });

  it("edits and reorders footer links without changing the saved description", () => {
    const alpha = { href: "https://example.com/a", id: "a", label: "Alpha" };
    const beta = { href: "https://example.com/b", id: "b", label: "Beta" };
    const draft = { ...profile, footer: { description: "My work", links: [alpha, beta] } };
    const onChange = vi.fn();
    render(<LayoutEditor onChange={onChange} profile={draft} />);

    fireEvent.click(screen.getByRole("button", { name: "Move Beta up" }));

    expect(onChange).toHaveBeenLastCalledWith({
      ...draft,
      footer: { ...draft.footer, links: [beta, alpha] },
    });

    const [label] = screen.getAllByRole("textbox", { name: /Link label/ });
    if (!label) throw new Error("Missing footer link field");
    fireEvent.change(label, {
      target: { value: "Updated" },
    });

    expect(onChange).toHaveBeenLastCalledWith({
      ...draft,
      footer: { ...draft.footer, links: [{ ...alpha, label: "Updated" }, beta] },
    });
  });
});
