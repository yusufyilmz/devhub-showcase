// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  type SelectTriggerProps,
  SelectValue,
} from "./Select";
import { SelectField } from "./SelectField";

function DensitySelect({
  onValueChange,
  ...props
}: { onValueChange?: (value: string) => void } & Partial<SelectTriggerProps>) {
  return (
    <Select onValueChange={onValueChange}>
      <SelectTrigger aria-label="Display density" {...props}>
        <SelectValue placeholder="Select a density" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="comfortable">Comfortable</SelectItem>
        <SelectItem value="compact">Compact</SelectItem>
        <SelectItem disabled value="extra">
          Extra compact
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = vi.fn();
    Element.prototype.hasPointerCapture = vi.fn(() => false);
    Element.prototype.releasePointerCapture = vi.fn();
  });

  afterEach(cleanup);

  it("labels the field and submits the actual value for empty and populated choices", () => {
    render(
      <form aria-label="Job preferences">
        <SelectField emptyLabel="Any" label="Workplace" name="workplace">
          <SelectItem value="remote">Remote</SelectItem>
        </SelectField>
      </form>,
    );
    const form = screen.getByRole<HTMLFormElement>("form");
    const trigger = screen.getByRole("combobox", { name: "Workplace" });
    expect(screen.getByLabelText("Workplace")).toBe(trigger);
    expect(new FormData(form).getAll("workplace")).toEqual([""]);
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("option", { name: "Remote" }), { key: "Enter" });
    expect(new FormData(form).getAll("workplace")).toEqual(["remote"]);
  });

  it("shows the placeholder until a value is chosen", () => {
    render(<DensitySelect />);
    const trigger = screen.getByRole("combobox", { name: "Display density" });
    expect(trigger.textContent).toContain("Select a density");
    expect(trigger.getAttribute("data-placeholder")).not.toBeNull();
  });

  it("opens with the keyboard and reports the chosen option", async () => {
    const onValueChange = vi.fn();
    render(<DensitySelect onValueChange={onValueChange} />);
    const trigger = screen.getByRole("combobox", { name: "Display density" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(3);
    await waitFor(() => expect(document.activeElement?.textContent).toBe("Comfortable"));
    fireEvent.keyDown(document.activeElement as HTMLElement, { key: "Enter" });
    expect(onValueChange).toHaveBeenCalledWith("comfortable");
  });

  it("does not select a disabled option", () => {
    const onValueChange = vi.fn();
    render(<DensitySelect onValueChange={onValueChange} />);
    const trigger = screen.getByRole("combobox", { name: "Display density" });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const disabled = screen.getByRole("option", { name: "Extra compact" });
    expect(disabled.getAttribute("data-disabled")).not.toBeNull();
    fireEvent.click(disabled);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("marks an invalid trigger and keeps the small size", () => {
    render(<DensitySelect invalid size="sm" />);
    const trigger = screen.getByRole("combobox", { name: "Display density" });
    expect(trigger.getAttribute("aria-invalid")).toBe("true");
    expect(trigger.getAttribute("data-size")).toBe("sm");
  });

  it("does not open when disabled", () => {
    render(<DensitySelect disabled />);
    const trigger = screen.getByRole("combobox", { name: "Display density" });
    expect(trigger).toHaveProperty("disabled", true);
  });
});
