// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { profile } from "@internal/types";

import { LayoutEditor } from "./LayoutEditor";

describe("LayoutEditor", () => {
  afterEach(cleanup);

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
