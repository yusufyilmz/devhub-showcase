// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PalettePicker } from "./PalettePicker";

describe("PalettePicker", () => {
  afterEach(cleanup);

  it("shows a preset's typography and forwards the inherited option", () => {
    const change = vi.fn();
    render(
      <PalettePicker
        label="Interface theme"
        onChange={change}
        options={[
          { color: "var(--primary)", label: "Default", value: "" },
          {
            color: "var(--primary)",
            label: "Studio",
            mode: "dark",
            theme: "studio",
            value: "studio",
          },
        ]}
        value="studio"
        variant="theme"
      />,
    );
    const selected = screen.getByRole("button", { name: "Interface theme: Studio", pressed: true });
    expect(
      selected
        .querySelector('[data-theme="studio"][data-mode="dark"][data-font] [data-sample]')
        ?.getAttribute("data-sample"),
    ).toBe("Aa");
    fireEvent.click(screen.getByRole("button", { name: "Interface theme: Page default" }));
    expect(change).toHaveBeenCalledWith("");
  });

  it("uses preview tiles with native radio selection for arbitrary palettes", () => {
    const change = vi.fn();
    render(
      <PalettePicker
        label="Color"
        onChange={change}
        options={[
          { color: "teal", label: "Sea", value: "sea" },
          { color: "gold", label: "Sun", value: "sun" },
        ]}
        value="sea"
      />,
    );
    expect(screen.getByRole("group").querySelectorAll('[data-sample="Aa"]')).toHaveLength(2);
    fireEvent.click(screen.getByRole("radio", { name: "Sun" }));
    expect(change).toHaveBeenCalledWith("sun");
  });

  it("puts an option's data attributes on its color dot", () => {
    render(
      <PalettePicker
        label="Accent color"
        onChange={() => undefined}
        options={[
          {
            attributes: { "data-preview-accent": "violet" },
            color: "rgb(var(--portfolio-accent-dark))",
            label: "Violet",
            value: "violet",
          },
        ]}
        value="violet"
        variant="chip"
      />,
    );
    expect(document.querySelectorAll('[data-preview-accent="violet"]')).toHaveLength(1);
  });
});
