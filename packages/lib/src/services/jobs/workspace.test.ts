import { describe, expect, it, vi } from "vitest";

import { subscriptionFingerprint } from "@mydevstudio/services/notifications/server";

import { bindProfileWorkspace } from "../profile/workspace-client";
import { createJobStorageClient } from "./storage";
import { createJobWorkspaceService } from "./workspace";

vi.mock("./storage");

describe("Job push registration status", () => {
  it("only looks for the endpoint on the signed-in account", async () => {
    const endpoint = "https://example.test/alerts";
    const id = subscriptionFingerprint(endpoint);
    const maybeSingle = vi.fn().mockResolvedValueOnce({ data: { id }, error: null });
    maybeSingle.mockResolvedValueOnce({ data: null, error: null });
    const idFilter = vi.fn(() => ({ maybeSingle }));
    const ownerFilter = vi.fn(() => ({ eq: idFilter }));
    const select = vi.fn(() => ({ eq: ownerFilter }));
    const from = vi.fn(() => ({ select }));
    const client = { from } as unknown as ReturnType<typeof createJobStorageClient>;
    vi.mocked(createJobStorageClient).mockReturnValue(client);
    const { changeJobs } = createJobWorkspaceService({
      assessJobMatches: vi.fn(),
      jobAlertConfig: () => null,
      jobsPushConfig: () => ({ publicKey: "test" }),
      prepareJobApplication: vi.fn(),
      storage: () => ({}),
    });
    const check = (id: string) =>
      changeJobs(
        bindProfileWorkspace(
          { readProfile: vi.fn(), user: { id } } as Parameters<typeof changeJobs>[0],
          client,
        ),
        { action: "pushStatus", endpoint },
        new AbortController().signal,
      );

    await expect(check("device-owner")).resolves.toEqual({ registered: true });
    await expect(check("other-account")).resolves.toEqual({ registered: false });
    expect(from).toHaveBeenCalledWith("job_push_devices");
    expect(ownerFilter.mock.calls).toEqual([
      ["user_id", "device-owner"],
      ["user_id", "other-account"],
    ]);
    expect(idFilter.mock.calls).toEqual([
      ["id", id],
      ["id", id],
    ]);
  });
});
