// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createEmptyProfile } from "@internal/types";

import { useDraft } from "./use-draft";

describe("owner draft", () => {
  const initial = {
    id: "draft-1",
    isPublic: true,
    profile: {
      ...createEmptyProfile({ email: "alex@example.test" }),
      name: "Alex",
      templateChosen: true,
      title: "Illustrator",
    },
    revision: 3,
    updatedAt: "",
    username: "alex-demo",
  };
  afterEach(() => {
    cleanup();
    sessionStorage.clear();
  });
  it("offers this account's private work again after reload without leaking it to another owner", () => {
    const props = { initial, lang: "en" as const, ownerId: "alex", saveAction: vi.fn() };
    const first = renderHook(() => useDraft(props));
    act(() => first.result.current.setDraft({ ...initial.profile, title: "Alex's draft" }));
    first.unmount();
    const other = renderHook(() => useDraft({ ...props, ownerId: "another" }));
    expect(other.result.current.recovery.candidate).toBeNull();
    other.unmount();
    const reopened = renderHook(() => useDraft(props));
    expect(reopened.result.current.canSave).toBe(false);
    act(() => reopened.result.current.recovery.restore());
    expect(reopened.result.current.draft.title).toBe("Alex's draft");
    expect(reopened.result.current.canSave).toBe(true);
    expect(props.saveAction).not.toHaveBeenCalled();
  });
  it("keeps a stale edit recoverable and never retries over a newer revision", async () => {
    const saveAction = vi
      .fn()
      .mockResolvedValue({ code: "stale", error: "Newer changes", ok: false, status: 409 });
    const { result } = renderHook(() =>
      useDraft({ initial, lang: "en", ownerId: "alex", saveAction }),
    );
    act(() => result.current.setDraft({ ...initial.profile, title: "An unsaved title" }));
    await act(async () => {
      await result.current.save();
    });
    expect(result.current.draft.title).toBe("An unsaved title");
    expect(result.current.recovery.stale).toBe(true);
    expect(result.current.canSave).toBe(false);
    expect(result.current.saved.revision).toBe(3);
  });
  it("allows correcting a username collision and saves only the current private draft", async () => {
    const saveAction = vi
      .fn()
      .mockResolvedValueOnce({ code: "username", error: "In use", ok: false, status: 409 })
      .mockResolvedValueOnce({
        ok: true,
        snapshot: { ...initial, revision: 4, username: "alex-one" },
      });
    const { result } = renderHook(() =>
      useDraft({ initial, lang: "en", ownerId: "alex", saveAction }),
    );
    act(() => result.current.setUsername("taken"));
    await act(async () => {
      await result.current.save();
    });
    expect(result.current.canSave).toBe(true);
    act(() => result.current.setUsername("alex-one"));
    await act(async () => {
      await result.current.save();
    });
    expect(saveAction.mock.lastCall?.[0]).toEqual({
      id: "draft-1",
      profile: initial.profile,
      revision: 3,
      username: "alex-one",
    });
    expect(result.current.dirty).toBe(false);
    expect(result.current.saved.revision).toBe(4);
  });
});
