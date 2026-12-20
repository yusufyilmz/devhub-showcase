// @vitest-environment jsdom
import type { PropsWithChildren } from "react";

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { type AssistantActions, AssistantActionsContext } from "@internal/runtime/studio";
import { profile, validateProfile } from "@internal/types";

import { AiAssistantEditor } from "./AiAssistantEditor";

const assistant = {
  interviewPrep: vi.fn<AssistantActions["interviewPrep"]>(),
  propose: vi.fn<AssistantActions["propose"]>(),
  status: vi.fn<AssistantActions["status"]>(),
};

function AssistantTestProvider({ children }: PropsWithChildren) {
  return (
    <AssistantActionsContext.Provider value={assistant}>
      {children}
    </AssistantActionsContext.Provider>
  );
}

const draft = validateProfile(profile);
const proposal = {
  changes: [
    { field: "title", reason: "Concise role", value: JSON.stringify("Frontend engineer") },
    {
      field: "summary",
      reason: "Shorter introduction",
      value: JSON.stringify("A suggested summary."),
    },
  ],
  summary: "Refine introduction",
};
async function generate() {
  fireEvent.change(screen.getByLabelText("What would you like to change?"), {
    target: { value: "Shorten the intro" },
  });
  fireEvent.click(await screen.findByRole("button", { name: "Generate proposal" }));
  return screen.findByRole("heading", { name: "Review proposed changes" });
}
describe("AI field review", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    assistant.status.mockResolvedValue({ enabled: true, limit: 10, ok: true, usage: 0 });
    assistant.propose.mockResolvedValue({ ok: true, proposal, revision: 4 });
  });
  afterEach(cleanup);
  it("waits for access before sending a pending Studio prompt", async () => {
    const status = Promise.withResolvers<Awaited<ReturnType<AssistantActions["status"]>>>();
    assistant.status.mockReturnValueOnce(status.promise);
    render(
      <AiAssistantEditor
        chat={{ editorHref: "/alex/edit" }}
        initialMessage="Clarify my title"
        managed={false}
        onChange={vi.fn()}
        profile={draft}
        profileId="owner"
        revision={4}
      />,
      { wrapper: AssistantTestProvider },
    );
    const send = screen.getByRole<HTMLButtonElement>("button", { name: "Send message" });
    expect(send.disabled).toBe(true);
    await act(async () => status.resolve({ enabled: true, limit: 10, ok: true, usage: 0 }));
    expect(send.disabled).toBe(false);
    fireEvent.click(send);
    await screen.findByRole("heading", { name: "Review proposed changes" });
  });
  it("requires a decision and changes only accepted fields, with undo available", async () => {
    const onChange = vi.fn();
    render(
      <AiAssistantEditor
        managed={false}
        onChange={onChange}
        profile={draft}
        profileId="owner"
        revision={4}
      />,
      { wrapper: AssistantTestProvider },
    );
    await generate();
    const apply = screen.getByRole("button", { name: "Apply selected changes to draft" });
    expect((apply as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("checkbox", { name: "title" }));
    fireEvent.click(apply);
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ summary: draft.summary, title: "Frontend engineer" }),
    );
    expect(screen.getByText(/Applied to your draft/)).toBeDefined();
  });
  it("disables an existing proposal when the draft or revision changes", async () => {
    const onChange = vi.fn();
    const view = render(
      <AiAssistantEditor
        managed={false}
        onChange={onChange}
        profile={draft}
        profileId="owner"
        revision={4}
      />,
      { wrapper: AssistantTestProvider },
    );
    await generate();
    fireEvent.click(screen.getByRole("button", { name: "Accept all proposed changes" }));
    view.rerender(
      <AiAssistantEditor
        managed={false}
        onChange={onChange}
        profile={{ ...draft, title: "Manual change" }}
        profileId="owner"
        revision={5}
      />,
    );
    expect(
      (screen.getByRole("button", { name: "Apply selected changes to draft" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
    expect(onChange).not.toHaveBeenCalled();
  });
  it("rejects a response for a different saved revision", async () => {
    assistant.propose.mockResolvedValueOnce({ ok: true, proposal, revision: 3 });
    const onChange = vi.fn();
    render(
      <AiAssistantEditor
        managed={false}
        onChange={onChange}
        profile={draft}
        profileId="owner"
        revision={4}
      />,
      { wrapper: AssistantTestProvider },
    );
    fireEvent.change(screen.getByLabelText("What would you like to change?"), {
      target: { value: "Shorten the intro" },
    });
    fireEvent.click(await screen.findByRole("button", { name: "Generate proposal" }));
    expect(await screen.findByText(/proposal revision does not match/)).toBeDefined();
    expect(onChange).not.toHaveBeenCalled();
  });
});
