// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Textarea } from "./Textarea";

describe("Textarea", () => {
  afterEach(cleanup);

  it("reports changes through the native textarea", () => {
    const onChange = vi.fn();
    render(<Textarea aria-label="Description" onChange={onChange} />);
    fireEvent.change(screen.getByRole("textbox", { name: "Description" }), {
      target: { value: "Short summary" },
    });
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("marks invalid content for assistive technology", () => {
    render(<Textarea aria-invalid aria-label="Description" />);
    expect(screen.getByRole("textbox", { name: "Description" }).getAttribute("aria-invalid")).toBe(
      "true",
    );
  });

  it("uses the portfolio size through its data attribute", () => {
    render(<Textarea aria-label="Description" size="portfolio" />);
    expect(screen.getByRole("textbox", { name: "Description" }).getAttribute("data-size")).toBe(
      "portfolio",
    );
  });

  it("is disabled when asked", () => {
    render(<Textarea aria-label="Description" disabled />);
    expect(screen.getByRole("textbox", { name: "Description" }).hasAttribute("disabled")).toBe(
      true,
    );
  });
});
