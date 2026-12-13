// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { getMessages } from "@mezatonline/i18n";

import { SubmissionForm } from "./submission-form";

describe("auction inventory selection", () => {
  afterEach(cleanup);
  it("requires an eligible item and submits its ID after keyboard selection", () => {
    render(
      <SubmissionForm
        items={[{ id: "item-clock", title: "Pilot clock" }]}
        labels={getMessages("en").auctionSubmissions}
        locale="en"
        requestId="new"
        saveSubmission={async () => {}}
      />,
    );
    const trigger = screen.getByRole<HTMLButtonElement>("combobox");
    const form = trigger.form;
    if (!form) throw new Error("Missing auction form");
    const item = form.elements.namedItem("itemId") as HTMLSelectElement;
    expect(item.validity.valueMissing).toBe(true);
    fireEvent.keyDown(trigger, { key: "Enter" });
    const options = within(screen.getByRole("listbox")).getAllByRole("option");
    expect(options).toHaveLength(1);
    const option = screen.getByRole("option", { name: "Pilot clock" });
    fireEvent.keyDown(option, { key: "Enter" });
    expect(item.validity.valueMissing).toBe(false);
    expect(new FormData(form).get("itemId")).toBe("item-clock");
  });
});
