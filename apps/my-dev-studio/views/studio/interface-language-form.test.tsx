// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { InterfaceLanguageForm } from "./interface-language-form";

describe("Studio language controls", () => {
  afterEach(cleanup);

  it("submits the alternate language without a destination or site mutation", async () => {
    const action = vi.fn(async (_previous, form: FormData) => {
      expect([...form.entries()]).toEqual([["locale", "tr"]]);
      return { saved: true };
    });
    render(<InterfaceLanguageForm action={action} compact locale="en" />);
    fireEvent.click(screen.getByRole("button", { name: "Switch interface language to Türkçe" }));
    await waitFor(() => expect(action).toHaveBeenCalledOnce());
    await waitFor(() => expect(screen.getByRole("button").hasAttribute("disabled")).toBe(false));
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("renders a translated retry error when saving fails", async () => {
    render(<InterfaceLanguageForm action={async () => ({ error: "save" })} locale="tr" />);
    fireEvent.change(screen.getByLabelText("Arayüz dili"), { target: { value: "en" } });
    fireEvent.click(screen.getByRole("button", { name: "Dili kaydet" }));
    expect((await screen.findByRole("alert")).textContent).toBe(
      "Dil kaydedilemedi. Tekrar deneyin.",
    );
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByRole("button").hasAttribute("disabled")).toBe(false);
  });
});
