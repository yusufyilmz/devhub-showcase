// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Input } from "./input";

describe("Input", () => {
  afterEach(cleanup);

  it("uses the field boundary for single and multiline controls and keeps caller overrides", () => {
    const { rerender } = render(<Input aria-label="Name" />);
    const hasFieldBorder = () => screen.getByRole("textbox").classList.contains("border-input");
    expect(hasFieldBorder()).toBe(true);
    rerender(<Input aria-label="Notes" textarea />);
    expect(hasFieldBorder()).toBe(true);
    rerender(<Input aria-label="Name" className="border-primary" />);
    expect(hasFieldBorder()).toBe(false);
    expect(screen.getByRole("textbox").classList.contains("border-primary")).toBe(true);
  });

  it("renders a native input that reports changes", () => {
    const onChange = vi.fn();
    render(<Input aria-label="Project name" onChange={onChange} />);
    const field = screen.getByRole("textbox", { name: "Project name" });
    fireEvent.change(field, { target: { value: "DevHub" } });
    expect(onChange).toHaveBeenCalledOnce();
    expect((field as HTMLInputElement).value).toBe("DevHub");
  });

  it("renders a native textarea with the requested rows and reports multiline changes", () => {
    const onChange = vi.fn();
    render(
      <Input
        aria-label="Project description"
        onChange={(event) => onChange(event.currentTarget.value)}
        rows={3}
        textarea
      />,
    );
    const field = screen.getByRole("textbox", { name: "Project description" });
    expect(field).toBeInstanceOf(HTMLTextAreaElement);
    expect(field.getAttribute("rows")).toBe("3");
    fireEvent.change(field, { target: { value: "First line\nSecond line" } });
    expect(onChange).toHaveBeenCalledWith("First line\nSecond line");
  });

  it("marks invalid fields for assistive technology and the destructive border", () => {
    render(<Input aria-invalid aria-label="Project name" />);
    const field = screen.getByRole("textbox", { name: "Project name" });
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(field.classList.contains("border-destructive")).toBe(true);
  });

  it("is not editable when disabled", () => {
    render(<Input aria-label="Project name" disabled />);
    expect(screen.getByRole("textbox", { name: "Project name" }).hasAttribute("disabled")).toBe(
      true,
    );
  });

  it("sets the large and comfortable variants through data attributes and height", () => {
    render(<Input aria-label="Portfolio name" density="comfortable" size="lg" />);
    const field = screen.getByRole("textbox", { name: "Portfolio name" });
    expect(field.getAttribute("data-size")).toBe("lg");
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
