// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createSectionPreset } from "../../document/sections";
import { SectionProposalReview } from "./SectionProposalReview";

const original = createSectionPreset({ kind: "services" }, () => crypto.randomUUID());
const suggested = {
  body: "",
  heading: "Our table",
  missingFacts: [],
  services: [],
  summary: "Shorten",
  ticket: "review",
};

function requestHeading() {
  fireEvent.click(screen.getByRole("button", { name: "Suggest a heading with AI" }));
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "Try a short heading" } });
  fireEvent.click(screen.getByRole("button", { name: "Generate suggestion" }));
  return screen.findByRole("button", { name: "Apply changes" });
}

describe("Section proposal review", () => {
  afterEach(cleanup);

  it("only updates the reviewed heading, keeping other local changes", async () => {
    const section = structuredClone(original);
    section.document.footer = { supportingText: "An unsaved note" };
    const result = structuredClone(original);
    result.document.header = { title: suggested.heading };
    const assistant = {
      accept: vi.fn().mockResolvedValue({ section: result }),
      propose: vi.fn().mockResolvedValue(suggested),
    };
    const apply = vi.fn();
    render(
      <SectionProposalReview
        assistant={assistant}
        onApply={apply}
        revision={1}
        section={section}
      />,
    );
    const confirm = await requestHeading();
    expect(assistant.propose).toHaveBeenCalledExactlyOnceWith({
      prompt: "Try a short heading",
      requestId: expect.any(String),
      revision: 1,
      selected: { id: section.id, title: original.document.header?.title },
    });
    expect(apply).not.toHaveBeenCalled();
    fireEvent.click(confirm);
    await waitFor(() => expect(apply).toHaveBeenCalledTimes(1));
    const expected = structuredClone(section);
    expected.document.header = { ...expected.document.header, title: suggested.heading };
    expect(apply).toHaveBeenCalledWith(expected);
    expect(assistant.accept).toHaveBeenCalledExactlyOnceWith("review");
  });

  it("ignores an acceptance returned after switching drafts", async () => {
    const pending = Promise.withResolvers<{ section: typeof original }>();
    const assistant = { accept: () => pending.promise, propose: async () => suggested };
    const apply = vi.fn();
    const view = (revision: number) => (
      <SectionProposalReview
        assistant={assistant}
        onApply={apply}
        revision={revision}
        section={original}
      />
    );
    const { rerender } = render(view(1));
    fireEvent.click(await requestHeading());
    rerender(view(2));
    await act(async () => pending.resolve({ section: original }));
    expect(apply).not.toHaveBeenCalled();
    expect(screen.queryByText("Our table")).toBeNull();
  });

  it("can cancel a pending request and ignores its late response", async () => {
    const pending = Promise.withResolvers<typeof suggested>();
    const assistant = { accept: vi.fn(), propose: () => pending.promise };
    const apply = vi.fn();
    render(<SectionProposalReview assistant={assistant} onApply={apply} revision={0} />);
    fireEvent.click(screen.getByRole("button", { name: "Draft a section with AI" }));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Offer private dining" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate suggestion" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel suggestion" }));
    await act(async () => pending.resolve(suggested));
    expect(assistant.accept).not.toHaveBeenCalled();
    expect(apply).not.toHaveBeenCalled();
    expect(screen.queryByText("Review suggestion")).toBeNull();
  });
});
