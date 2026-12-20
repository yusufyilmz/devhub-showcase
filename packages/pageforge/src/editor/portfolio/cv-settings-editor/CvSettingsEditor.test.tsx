// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { profile } from "@internal/types";

import { chooseOption } from "../../../__mocks__/select";
import { CvSettingsEditor } from "./CvSettingsEditor";

describe("CvSettingsEditor", () => {
  afterEach(cleanup);

  it("changes PDF page size using the page size menu", () => {
    const onChange = vi.fn();
    render(<CvSettingsEditor onChange={onChange} profile={profile} />);
    chooseOption("Page size", "US Letter");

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
