// @vitest-environment jsdom

import { useState } from "react";

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SegmentedControl, type SegmentedControlOption } from "./SegmentedControl";

afterEach(cleanup);

const options: SegmentedControlOption[] = [
  { label: "All", value: "all" },
  { label: "Drafts", value: "drafts" },
  { disabled: true, label: "Published", value: "published" },
];

function Controlled() {
  const [value, setValue] = useState("all");
  return (
    <>
      <SegmentedControl
        aria-label="Show"
        onValueChange={setValue}
        options={options}
        value={value}
      />
      <output>{value}</output>
    </>
  );
}

describe("SegmentedControl", () => {
  it("names the group and selects the default option", () => {
    render(<SegmentedControl aria-label="Show" defaultValue="drafts" options={options} />);
    expect(screen.getByRole("radiogroup", { name: "Show" })).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Drafts" }).getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("radio", { name: "All" }).getAttribute("aria-checked")).toBe("false");
  });

  it("selects an option on click and reports the change", () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        aria-label="Show"
        defaultValue="all"
        onValueChange={onValueChange}
        options={options}
      />,
    );
    fireEvent.click(screen.getByRole("radio", { name: "Drafts" }));
    expect(onValueChange).toHaveBeenCalledWith("drafts");
    expect(screen.getByRole("radio", { name: "Drafts" }).getAttribute("aria-checked")).toBe("true");
  });

  it("moves the selection with the arrow keys and skips disabled options", async () => {
    render(<SegmentedControl aria-label="Show" defaultValue="all" options={options} />);
    const all = screen.getByRole("radio", { name: "All" });
    all.focus();
    fireEvent.keyDown(all, { key: "ArrowRight" });
    await waitFor(() =>
      expect(screen.getByRole("radio", { name: "Drafts" }).getAttribute("aria-checked")).toBe(
        "true",
      ),
    );
    fireEvent.keyDown(screen.getByRole("radio", { name: "Drafts" }), { key: "ArrowRight" });
    await waitFor(() =>
      expect(screen.getByRole("radio", { name: "All" }).getAttribute("aria-checked")).toBe("true"),
    );
  });

  it("does not select a disabled option", () => {
    render(<SegmentedControl aria-label="Show" defaultValue="all" options={options} />);
    fireEvent.click(screen.getByRole("radio", { name: "Published" }));
    expect(screen.getByRole("radio", { name: "All" }).getAttribute("aria-checked")).toBe("true");
  });

  it("follows a controlled value", () => {
    render(<Controlled />);
    fireEvent.click(screen.getByRole("radio", { name: "Drafts" }));
    expect(screen.getByRole("status", { hidden: true }).textContent).toBe("drafts");
  });

  it("supports a pressed-button group that moves focus before selecting an option", async () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        aria-label="Show"
        defaultValue="all"
        onValueChange={onValueChange}
        options={options}
        presentation="toggle-group"
      />,
    );
    expect(screen.getByRole("group", { name: "Show" })).toBeTruthy();
    const all = screen.getByRole("button", { name: "All" });
    const drafts = screen.getByRole("button", { name: "Drafts" });
    all.focus();
    fireEvent.keyDown(all, { key: "ArrowRight" });
    await waitFor(() => expect(document.activeElement).toBe(drafts));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(all.getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(drafts);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("drafts");
    expect(drafts.getAttribute("aria-pressed")).toBe("true");
  });
});
