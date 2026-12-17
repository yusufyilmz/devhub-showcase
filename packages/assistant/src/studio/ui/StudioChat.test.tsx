// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { AssistantActions } from "@shared/runtime/studio";
import { profile, validateProfile } from "@shared/types";

import { StudioChat } from "./StudioChat";

const initial = {
  id: "owner",
  profile: validateProfile(profile),
  revision: 1,
  updatedAt: "2026-01-01",
};
function open(actions: Partial<AssistantActions>) {
  const assistantActions: AssistantActions = {
    interviewPrep: vi.fn(),
    propose: vi.fn(),
    status: async () => ({ enabled: true, limit: 10, ok: true, usage: 0 }),
    ...actions,
  };
  render(
    <StudioChat assistantActions={assistantActions} initial={initial} saveProfile={vi.fn()} />,
  );
  return assistantActions;
}
async function send(message: string) {
  const input = screen.getByRole<HTMLTextAreaElement>("textbox");
  await waitFor(() => expect(input.disabled).toBe(false));
  fireEvent.change(input, { target: { value: message } });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
}
describe("Studio companion chat", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });
  it.each([
    { ok: true, remaining: 0, text: "Open Sites." },
    { ok: false, reason: "limit" },
  ] as const)(
    "keeps the new UTC allowance when yesterday's request finishes late (ok=$ok)",
    async (result) => {
      vi.useFakeTimers({ now: Date.parse("2026-12-17T23:59:59Z") });
      const reply = Promise.withResolvers<typeof result>();
      const free = { enabled: false, limit: 0, ok: true, usage: 0 };
      const status = vi
        .fn()
        .mockResolvedValueOnce({ ...free, freeRemaining: 1 })
        .mockResolvedValue({ ...free, freeRemaining: 2 });
      await act(async () => {
        open({ question: () => reply.promise, status });
      });
      fireEvent.change(screen.getByRole("textbox"), { target: { value: "How do I start?" } });
      fireEvent.click(screen.getByRole("button", { name: "Send message" }));
      await act(() => vi.advanceTimersByTimeAsync(1200));
      expect(screen.getByText(/2 questions left today/)).toBeTruthy();
      await act(async () => reply.resolve(result));
      if (result.ok) expect(screen.getByText(result.text)).toBeTruthy();
      else expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe("How do I start?");
      expect(screen.queryByText(/Daily limit reached/)).toBeNull();
      expect(screen.getByText(/2 questions left today/)).toBeTruthy();
    },
  );
  it("checks again every midnight even when the previous reset returned the same count", async () => {
    vi.useFakeTimers({ now: Date.parse("2026-12-17T23:59:59Z") });
    const free = { enabled: false, limit: 0, ok: true, usage: 0 };
    const status = vi
      .fn()
      .mockResolvedValueOnce({ ...free, freeRemaining: 0 })
      .mockResolvedValueOnce({ ...free, freeRemaining: 0 })
      .mockResolvedValue({ ...free, freeRemaining: 2 });
    await act(async () => {
      open({ status });
    });
    await act(() => vi.advanceTimersByTimeAsync(1200));
    expect(screen.getByText(/0 questions left today/)).toBeTruthy();
    await act(() => vi.advanceTimersByTimeAsync(86_400_000));
    expect(screen.getByText(/2 questions left today/)).toBeTruthy();
  });
  it("shows free limits and sends only the question without the draft", async () => {
    const actions = open({
      edit: vi.fn(),
      question: vi.fn().mockResolvedValue({ ok: true, remaining: 0, text: "Open your site" }),
      status: async () => ({ enabled: false, freeRemaining: 1, limit: 0, ok: true, usage: 0 }),
    });
    await send("How can I add a page?");
    await screen.findByText(/Open your site/);
    expect(screen.getByText(/0 questions left today/)).toBeTruthy();
    expect(screen.queryByText(/send your draft to OpenAI/)).toBeNull();
    expect(screen.queryByText(/Switch to dark theme/)).toBeNull();
    expect(actions.question).toHaveBeenCalledWith({
      message: "How can I add a page?",
      profileId: "owner",
      requestId: expect.any(String),
    });
    expect(actions.edit).not.toHaveBeenCalled();
    expect(actions.propose).not.toHaveBeenCalled();
  });
  it("keeps an ambiguous command editable and asks no more than twice", async () => {
    const edit = vi.fn().mockResolvedValue({ kind: "clarify", summary: "Which page?" });
    open({ edit });
    await send("Delete page");
    expect(await screen.findByText("Which page?")).toBeTruthy();
    expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe("Delete page");
    await send("Delete page example");
    await screen.findAllByText("Which page?");
    await send("Delete page example/demo");
    await waitFor(() => expect(edit).toHaveBeenCalledTimes(3));
    expect(screen.getAllByText("Which page?")).toHaveLength(2);
  });
  it("clears an invalidated review and offers a fresh review of the saved design", async () => {
    const message = "Add section alex/work titled Intro";
    const edit = vi
      .fn()
      .mockResolvedValueOnce({
        destructive: false,
        kind: "preview",
        summary: "Add Intro",
        ticket: "review",
      })
      .mockResolvedValueOnce({ kind: "denied" });
    open({ edit });
    await send(message);
    fireEvent.click(await screen.findByRole("button", { name: "Apply change" }));
    expect(await screen.findByText(/Send the command again to review/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Apply change" })).toBeNull();
    expect(screen.queryByText(/Changes saved/)).toBeNull();
    expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe(message);
  });
  it("cancels without saving, then confirms the reviewed deletion", async () => {
    const edit = vi.fn().mockResolvedValue({
      destructive: true,
      kind: "preview",
      summary: "Archive Work",
      ticket: "review",
    });
    open({ edit });
    await send("Delete page alex/work");
    fireEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    expect(edit).toHaveBeenCalledTimes(1);
    await send("Delete page alex/work");
    edit.mockResolvedValue({ kind: "applied", summary: "Archive Work" });
    fireEvent.click(await screen.findByRole("button", { name: "Confirm deletion" }));
    await waitFor(() =>
      expect(edit).toHaveBeenLastCalledWith({
        confirm: true,
        message: "Delete page alex/work",
        profileId: "owner",
        ticket: "review",
      }),
    );
  });
});
