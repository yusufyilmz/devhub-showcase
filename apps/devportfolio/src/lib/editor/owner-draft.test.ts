import { beforeEach, describe, expect, it, vi } from "vitest";

import { createEmptyProfile } from "@internal/types";

import { requireWorkspace } from "@/lib/auth";

import { ownerDraft } from "./owner-draft";

vi.mock(import("@/lib/auth"), () => ({ requireWorkspace: vi.fn() }));
vi.mock(import("next/navigation"), () => ({
  notFound() {
    throw new Error("not found");
  },
  redirect(path: string) {
    throw new Error(`redirect ${path}`);
  },
}));

describe("portfolio owner routes", () => {
  const profile = { ...createEmptyProfile({ email: "alex@example.test" }), templateChosen: true };
  const snapshot = {
    id: "owned-profile",
    profile,
    revision: 2,
    updatedAt: "",
    username: "alex-demo",
  };
  function session(data: typeof snapshot) {
    vi.mocked(requireWorkspace).mockResolvedValue({
      readProfile: async () => data,
      user: { id: "alex" },
    } as unknown as Awaited<ReturnType<typeof requireWorkspace>>);
  }
  beforeEach(() => session(snapshot));
  it("does not fall back to the signed-in user's draft for another username", async () => {
    await expect(ownerDraft("someone-else")).rejects.toThrow("not found");
    await expect(ownerDraft("alex-demo")).resolves.toMatchObject({
      initial: snapshot,
      ownerId: "alex",
    });
  });
  it.each(["setup", "setup-demo"])(
    "does not mistake the claimed handle %s for the setup route",
    async (username) => {
      session({ ...snapshot, username });
      await expect(ownerDraft(username)).resolves.toMatchObject({ initial: { username } });
      await expect(ownerDraft()).rejects.toThrow(`redirect /${username}/edit`);
    },
  );
  it("keeps the chosen layout on the setup route while the username is unclaimed", async () => {
    session({ ...snapshot, username: "cv-285d616c-c2cf-454d-a73c-568b313b60ed" });
    await expect(ownerDraft(undefined, "creator")).resolves.toMatchObject({
      initial: { username: "" },
    });
  });
  it("sends a returning owner straight to the editor", async () => {
    await expect(ownerDraft()).rejects.toThrow("redirect /alex-demo/edit");
  });
  it("does not expose the provisioned username during setup", async () => {
    session({ ...snapshot, username: "cv-285d616c-c2cf-454d-a73c-568b313b60ed" });
    const result = await ownerDraft();
    expect(result.initial.username).toBe("");
  });
  it("sends an expired session to sign-in", async () => {
    vi.mocked(requireWorkspace).mockRejectedValue(new Error("expired"));
    await expect(ownerDraft("alex-demo")).rejects.toThrow("redirect /login");
  });
});
