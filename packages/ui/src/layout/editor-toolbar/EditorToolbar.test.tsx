// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { EditorToolbar } from "./EditorToolbar";

describe("EditorToolbar", () => {
  afterEach(cleanup);

  it("announces the save state in a live status region", () => {
    render(<EditorToolbar onSave={() => {}} pageName="Olive Kitchen" status="saving" />);
    const status = screen.getByRole("status");
    expect(status.textContent).toBe("Saving…");
    expect(screen.getByRole("button", { name: "Save page" }).hasAttribute("disabled")).toBe(true);
  });

  it.each([
    ["draft", "Draft"],
    ["unsaved", "Unsaved changes"],
    ["saving", "Saving…"],
    ["saved", "All changes saved"],
    ["failed", "Save failed"],
    ["stale", "Newer revision"],
  ] as const)("shows an icon and announces %s", (status, label) => {
    render(<EditorToolbar pageName="Home" status={status} />);
    const indicator = screen.getByRole("status");
    expect(indicator.title).toBe(label);
    expect(indicator.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    expect(indicator.querySelector(".sr-only")?.textContent).toBe(label);
  });

  it("keeps the compact saving label in the accessible name", () => {
    render(<EditorToolbar pageName="Home" size="compact" status="saving" />);
    expect(screen.getByRole("button", { name: "Saving…" }).hasAttribute("disabled")).toBe(true);
  });

  it("offers a retry after a failed save", () => {
    const onSave = vi.fn();
    render(<EditorToolbar onSave={onSave} pageName="Home" status="failed" />);
    fireEvent.click(screen.getByRole("button", { name: "Retry save" }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it("disables Save when nothing is saveable and marks the current page", () => {
    render(<EditorToolbar onHome={() => {}} onSave={() => {}} pageName="Home" status="saved" />);
    expect(screen.getByRole("button", { name: "Save page" }).hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("button", { name: "Home" }).getAttribute("aria-current")).toBe("page");
  });

  it("hides the page row when showPages is false", () => {
    render(<EditorToolbar pageName="Home" showPages={false} />);
    expect(screen.queryByRole("navigation", { name: "Pages" })).toBeNull();
    expect(screen.getByRole("button", { name: "Preview" })).toBeTruthy();
  });

  it("disables actions that have no handler", () => {
    render(<EditorToolbar pageName="Home" />);
    expect(screen.getByRole("button", { name: "Preview" }).hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("button", { name: "Add page" }).hasAttribute("disabled")).toBe(true);
  });

  it("keeps room for the page name when forced wide", () => {
    render(<EditorToolbar pageName="Olive Kitchen" size="wide" />);
    const name = screen.getByText("Olive Kitchen");
    expect(name.parentElement?.className).toContain("min-w-40");
    expect(name.parentElement?.parentElement?.className).toContain("flex-wrap");
  });

  it("places the compact save controls alongside the document status, before page navigation", () => {
    const pageName = "Ressources et paramètres de publication du site";
    render(<EditorToolbar onSave={() => {}} pageName={pageName} size="compact" status="unsaved" />);
    const save = screen.getByRole("button", { name: "Save page" });
    const status = screen.getByRole("status");
    const pages = screen.getByRole("navigation", { name: "Pages" });

    expect(status.textContent).toContain("Unsaved changes");
    const controlsRow = status.parentElement?.parentElement;
    expect(controlsRow?.contains(save)).toBe(true);
    expect(controlsRow?.contains(pages)).toBe(false);
    expect(controlsRow?.contains(screen.getByText(pageName))).toBe(true);
    expect(
      screen.getByText(pageName).compareDocumentPosition(status) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(save.compareDocumentPosition(pages) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("puts icon actions before the host's page list", () => {
    const onAddPage = vi.fn();
    const onSave = vi.fn();
    const onPreview = vi.fn();
    const onSelect = vi.fn();
    render(
      <EditorToolbar
        onAddPage={onAddPage}
        onPreview={onPreview}
        onSave={onSave}
        pageName="Studio"
        pages={[
          { id: "one", label: "Page 1", onClick: onSelect },
          { current: true, id: "two", label: "Page 2" },
        ]}
      />,
    );
    const buttons = screen.getAllByRole("button");
    expect(buttons.slice(0, 3).map((button) => button.getAttribute("aria-label"))).toEqual([
      "Add page",
      "Save page",
      "Preview",
    ]);
    for (const button of buttons.slice(0, 3)) {
      expect(button.querySelector("svg")).toBeTruthy();
      fireEvent.click(button);
    }
    expect(onAddPage).toHaveBeenCalledOnce();
    expect(onSave).toHaveBeenCalledOnce();
    expect(onPreview).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Page 1" }));
    expect(onSelect).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "Page 2" }).getAttribute("aria-current")).toBe(
      "page",
    );
  });

  it("shows compact preview only when the host supplies it", () => {
    const onPreview = vi.fn();
    const { rerender } = render(<EditorToolbar pageName="Olive Kitchen" size="compact" />);
    expect(screen.queryByRole("button", { name: "Preview" })).toBeNull();

    rerender(<EditorToolbar onPreview={onPreview} pageName="Olive Kitchen" size="compact" />);
    fireEvent.click(screen.getByRole("button", { name: "Preview" }));
    expect(onPreview).toHaveBeenCalledOnce();
  });
});
