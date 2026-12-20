import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Workspace } from "@internal/types";

import { starterWorkspace } from "./defaults";
import {
  createFitnessWorkspaceService,
  InvalidWorkspaceError,
  RevisionConflictError,
} from "./index";

const mocks = vi.hoisted(() => ({
  loadLegacy: vi.fn(),
  repository: vi.fn(),
  save: vi.fn(),
}));

vi.mock("../../db/client", () => ({ database: () => ({}) }));
vi.mock("../../db/migrations/load-v1-workspace", () => ({ loadV1Workspace: mocks.loadLegacy }));
vi.mock("../../repositories/workspace/index", async (original) => ({
  ...(await original()),
  WorkspaceRepository: class {
    constructor(db: unknown, importWorkspace: (userId: string) => Promise<Workspace>) {
      mocks.repository(db, importWorkspace);
      this.importWorkspace = importWorkspace;
    }

    private readonly importWorkspace: (userId: string) => Promise<Workspace>;

    async load(userId: string) {
      return { revision: 0, state: await this.importWorkspace(userId) };
    }

    save = mocks.save;
  },
}));

const userId = "fixture-owner";
const client = {} as Parameters<typeof createFitnessWorkspaceService>[0]["client"];

describe("Fitness workspace service", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.loadLegacy.mockResolvedValue(null);
    mocks.save.mockResolvedValue(3);
  });

  it("uses the verified owner for legacy import and falls back to the starter only if absent", async () => {
    const service = createFitnessWorkspaceService({ client, userId });
    expect(await service.load()).toEqual({ revision: 0, state: starterWorkspace() });
    expect(mocks.loadLegacy).toHaveBeenCalledExactlyOnceWith(client, userId);

    const legacy = starterWorkspace();
    legacy.settings.name = "Imported athlete";
    mocks.loadLegacy.mockResolvedValueOnce(legacy);
    expect(await service.load()).toEqual({ revision: 0, state: legacy });

    mocks.loadLegacy.mockRejectedValueOnce(new Error("Legacy import failed."));
    await expect(service.load()).rejects.toThrow("Legacy import failed.");
  });

  it("validates the workspace and writes to the verified owner at the given revision", async () => {
    const service = createFitnessWorkspaceService({ client, userId });
    const state = starterWorkspace();
    await expect(service.save({ revision: 2, state })).resolves.toBe(3);
    expect(() => service.save({ revision: 2, state: {} })).toThrow(InvalidWorkspaceError);
    expect(mocks.save).toHaveBeenCalledExactlyOnceWith(userId, state, 2);
  });

  it("propagates revision conflicts without retrying stale writes", async () => {
    mocks.save.mockRejectedValueOnce(new RevisionConflictError());
    const service = createFitnessWorkspaceService({ client, userId });
    await expect(service.save({ revision: 3, state: starterWorkspace() })).rejects.toBeInstanceOf(
      RevisionConflictError,
    );
    expect(mocks.save).toHaveBeenCalledTimes(1);
  });
});
