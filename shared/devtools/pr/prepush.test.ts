import { describe, expect, it } from "vitest";

import { selectPushBase } from "./prepush.ts";

const head = "a".repeat(40);
const base = "b".repeat(40);
const zero = "0".repeat(40);
const update = (local: string, remote: string) =>
  `refs/heads/feature ${local} refs/heads/feature ${remote}`;

describe("pre-push", () => {
  it("uses the remote commit for an existing branch", () => {
    expect(
      selectPushBase(
        update(head, base),
        head,
        "origin",
        () => base,
        () => base,
      ),
    ).toEqual({ base });
  });

  it("uses the remote main merge base for a new branch", () => {
    const mergeBase = (ref: string) => {
      expect(ref).toBe("refs/remotes/origin/main");
      return base;
    };
    expect(selectPushBase(update(head, zero), head, "origin", mergeBase, () => undefined)).toEqual({
      base,
    });
  });

  it("compares new branches with the configured branch on the pushed remote", () => {
    const refs: string[] = [];
    const mergeBase = (ref: string) => {
      refs.push(ref);
      return base;
    };
    selectPushBase(update(head, zero), head, "upstream", mergeBase, () => undefined, "release/v2");
    expect(refs).toEqual(["refs/remotes/upstream/release/v2"]);
  });

  it("falls back to full checks for unavailable or divergent push bases", () => {
    expect(
      selectPushBase(
        update(head, base),
        head,
        "origin",
        () => undefined,
        () => undefined,
      ),
    ).toEqual({ base: undefined });
    expect(
      selectPushBase(
        update(head, base),
        head,
        "origin",
        () => base,
        () => head,
      ),
    ).toEqual({ base: undefined });
  });

  it("skips branch deletions and tag-only pushes", () => {
    expect(
      selectPushBase(
        update(zero, base),
        head,
        "origin",
        () => base,
        () => base,
      ),
    ).toEqual({ skip: true });
    expect(
      selectPushBase(
        `refs/tags/v1 ${head} refs/tags/v1 ${zero}`,
        head,
        "origin",
        () => base,
        () => base,
      ),
    ).toEqual({ skip: true });
  });

  it("rejects pushing a branch that does not match the checked-out commit", () => {
    expect(() =>
      selectPushBase(
        update(base, zero),
        head,
        "origin",
        () => base,
        () => base,
      ),
    ).toThrow(/checked.out/i);
  });

  it("uses full checks for multiple branches with different comparison bases", () => {
    const other = "c".repeat(40);
    const updates = `${update(head, base)}\nrefs/heads/another ${head} refs/heads/another ${other}`;
    expect(
      selectPushBase(
        updates,
        head,
        "origin",
        (ref) => ref,
        (ref) => ref,
      ),
    ).toEqual({ base: undefined });
  });
});
