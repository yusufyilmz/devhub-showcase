import { beforeEach, describe, expect, it, vi } from "vitest";

import { allowCvImport } from "./cv-import-limit";
import { allowPortfolioChat } from "./portfolio-chat-limit";
import { allowJobAssistant, allowStudioAssistant } from "./studio-assistant-limit";

const evaluate = vi.hoisted(() => vi.fn());
vi.mock("@upstash/redis", () => ({
  Redis: class {
    eval = evaluate;
  },
}));
vi.mock("@internal/config/env", () => ({ env: process.env }));

describe("Shared daily budgets", () => {
  beforeEach(() => {
    evaluate.mockReset().mockResolvedValue(1);
  });
  it("checks a daily account cap before the Studio pool and isolates jobs", async () => {
    expect(await allowStudioAssistant("one")).toBe(true);
    expect(evaluate).toHaveBeenCalledWith(
      expect.any(String),
      ["studio-assistant:user:one", "studio-assistant:daily:one", "studio-assistant:global"],
      [10, 20, 100],
    );
    await allowJobAssistant("one");
    expect(evaluate).toHaveBeenLastCalledWith(
      expect.any(String),
      ["job-assistant:user:one", "job-assistant:daily:one", "job-assistant:global"],
      [10, 20, 100],
    );
  });
  it.each([
    ["invalid", 100, 10],
    ["50", 50, 5],
    ["2", 2, 1],
    ["500", 500, 10],
  ] as const)("limits one CV importer with a %s platform setting", async (value, total, daily) => {
    vi.stubEnv("CV_IMPORT_DAILY_LIMIT", value);
    evaluate.mockResolvedValueOnce(0);
    expect(await allowCvImport("one")).toBe(false);
    expect(evaluate).toHaveBeenCalledWith(
      expect.any(String),
      ["cv-import:user:one", "cv-import:daily:one", "cv-import:global"],
      [3, daily, total],
    );
    vi.unstubAllEnvs();
  });
  it("isolates visitors without storing client addresses and retains aggregate caps", async () => {
    await allowPortfolioChat("main", "192.0.2.1");
    await allowPortfolioChat("main", "192.0.2.2");
    const [first, second] = evaluate.mock.calls.map((call) => call[1]);
    expect(first[0]).not.toBe(second[0]);
    expect(first.slice(-2)).toEqual(["mydevstudio:chat:main", "mydevstudio:chat:global"]);
    expect(first.slice(-2)).toEqual(second.slice(-2));
    expect(JSON.stringify(first)).not.toContain("192.0.2.1");
  });
  it("refuses an unavailable counter", async () => {
    evaluate.mockRejectedValueOnce(new Error("offline"));
    await expect(allowStudioAssistant("one")).rejects.toThrow("offline");
  });
});
