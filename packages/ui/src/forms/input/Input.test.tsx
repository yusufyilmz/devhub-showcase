// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Input } from "./Input";

describe("Input", () => {
  afterEach(cleanup);

  it("renders a native input that reports changes", () => {
    const onChange = vi.fn();
    render(<Input aria-label="Project name" onChange={onChange} />);
    const field = screen.getByRole("textbox", { name: "Project name" });
    fireEvent.change(field, { target: { value: "DevHub" } });
    expect(onChange).toHaveBeenCalledOnce();
    expect((field as HTMLInputElement).value).toBe("DevHub");
  });

  it("marks invalid fields for assistive technology and the destructive border", () => {
    render(<Input aria-invalid aria-label="Project name" />);
    const field = screen.getByRole("textbox", { name: "Project name" });
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(field.className).toContain("aria-invalid:border-destructive");
  });

  it("is not editable when disabled", () => {
    render(<Input aria-label="Project name" disabled />);
    expect(screen.getByRole("textbox", { name: "Project name" }).hasAttribute("disabled")).toBe(
      true,
    );
  });

  it("sets the portfolio and comfortable variants through data attributes and height", () => {
    render(<Input aria-label="Portfolio name" density="comfortable" size="portfolio" />);
    const field = screen.getByRole("textbox", { name: "Portfolio name" });
    expect(field.getAttribute("data-size")).toBe("portfolio");
    expect(field.getAttribute("data-density")).toBe("comfortable");
    expect(field.className).toContain("h-[59px]");
  });

  it("uses the 44px field for comfortable density with the default size", () => {
    render(<Input aria-label="Project name" density="comfortable" />);
    const field = screen.getByRole("textbox", { name: "Project name" });
    expect(field.getAttribute("data-density")).toBe("comfortable");
    expect(field.classList.contains("h-11")).toBe(true);
  });

  it("drops the field styling when unstyled", () => {
    render(<Input aria-label="Plain" className="custom" unstyled />);
    const field = screen.getByRole("textbox", { name: "Plain" });
    expect(field.className).toBe("custom");
  });
});
