// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { profile } from "@internal/types";

import { CvSettingsEditor } from "./CvSettingsEditor";

describe("CvSettingsEditor", () => {
  afterEach(cleanup);

  it("uses a native select to change PDF page size", () => {
    const onChange = vi.fn();
    render(<CvSettingsEditor onChange={onChange} profile={profile} />);
    const pageSize = screen.getByRole("combobox", { name: "Page size" });

    expect(pageSize.tagName).toBe("SELECT");
    fireEvent.change(pageSize, { target: { value: "LETTER" } });

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ cvSettings: expect.objectContaining({ pageSize: "LETTER" }) }),
    );
  });

  it("keeps the PDF email setting and field visibility in sync", () => {
    const onChange = vi.fn();
    const draft = { ...profile, cvFields: { ...profile.cvFields, email: false } };
    render(<CvSettingsEditor onChange={onChange} profile={draft} />);
    const checkbox = screen.getByRole("checkbox", { name: "Include email" });
    fireEvent.click(checkbox);

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({
        cvFields: { ...draft.cvFields, email: true },
        cvSettings: expect.objectContaining({ showEmail: true }),
      }),
    );
  });
});
