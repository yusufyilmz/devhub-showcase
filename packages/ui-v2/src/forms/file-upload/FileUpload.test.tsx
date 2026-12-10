// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FileUpload } from "./FileUpload";

describe("FileUpload", () => {
  afterEach(cleanup);

  it("labels the browse button with the field label and shows the empty copy", () => {
    render(
      <FileUpload
        helperText="PDF, DOCX or UTF-8 text, up to 3 MB."
        label="Your CV file"
        name="cv"
      />,
    );
    const button = screen.getByRole("button", { name: /Your CV file/ });
    expect(button.textContent).toBe("Choose file");
    expect(screen.getByText("No file selected")).toBeTruthy();
    expect(screen.getByText("PDF, DOCX or UTF-8 text, up to 3 MB.")).toBeTruthy();
  });

  it("opens the file picker from the browse button", () => {
    const { container } = render(<FileUpload label="Your CV file" name="cv" />);
    const input = container.querySelector("input[type='file']") as HTMLInputElement;
    const clickSpy = vi.spyOn(input, "click");
    fireEvent.click(screen.getByRole("button", { name: /Your CV file/ }));
    expect(clickSpy).toHaveBeenCalledTimes(1);
  });

  it("shows the chosen file name and reports the change", () => {
    const onChange = vi.fn();
    const { container } = render(<FileUpload label="Your CV file" name="cv" onChange={onChange} />);
    const input = container.querySelector("input[type='file']") as HTMLInputElement;
    const file = new File(["cv"], "resume.pdf", { type: "application/pdf" });
    fireEvent.change(input, { target: { files: [file] } });
    expect(screen.getByText("resume.pdf")).toBeTruthy();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("announces the error as an alert and marks the input invalid", () => {
    const { container } = render(
      <FileUpload error="The file is larger than 3 MB." label="Your CV file" name="cv" />,
    );
    expect(screen.getByRole("alert").textContent).toBe("The file is larger than 3 MB.");
    const input = container.querySelector("input[type='file']") as HTMLInputElement;
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });

  it("disables the browse button and the input together", () => {
    const { container } = render(<FileUpload disabled label="Your CV file" name="cv" />);
    expect(screen.getByRole("button", { name: /Your CV file/ })).toHaveProperty("disabled", true);
    const input = container.querySelector("input[type='file']") as HTMLInputElement;
    expect(input.disabled).toBe(true);
  });
});
