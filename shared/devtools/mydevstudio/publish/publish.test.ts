import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";

import { project } from "../../skills/fixture.ts";
import { runPublish } from "./publish.ts";

const version = "0.1.0";
const user = "test-owner";
const missing = () => new Response(null, { status: 404 });

function fixture(names = ["ui"], extra = {}) {
  const dir = project();
  const sums = names.map((name) => {
    dir.write(
      "package/package.json",
      JSON.stringify({
        name: `@mydevstudio/${name}`,
        publishConfig: { access: "public" },
        version,
        ...extra,
      }),
    );
    const file = `${name}.tgz`;
    execFileSync("tar", ["-czf", file, "package"], { cwd: dir.root });
    const digest = createHash("sha512")
      .update(readFileSync(join(dir.root, file)))
      .digest("hex");
    return `${digest}  ${file}`;
  });
  dir.write("SHA512SUMS", `${sums.join("\n")}\n`);
  const integrity = `sha512-${Buffer.from(sums[0]!.slice(0, 128), "hex").toString("base64")}`;
  return { ...dir, integrity, options: { dir: dir.root, user, version } };
}

describe("local npm releases", () => {
  const registry = vi.fn(missing);
  const npm = vi.fn((args: string[]): string => (args[0] === "whoami" ? user : "undefined"));
  beforeEach(() => {
    vi.stubGlobal("fetch", registry);
    vi.spyOn(console, "log").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.resetAllMocks();
  });

  it("checks only selected archives offline and rejects altered bytes", async () => {
    const f = fixture(["ui", "services"]);
    onTestFinished(f.cleanup);
    f.write("services.tgz", "changed");
    await expect(runPublish({ ...f.options, package: ["ui"] }, npm)).resolves.toBe(0);
    await expect(runPublish({ ...f.options, publish: true }, npm)).rejects.toThrow(/checksum/i);
    await expect(runPublish({ ...f.options, package: ["unknown"] }, npm)).rejects.toThrow(
      /unknown/i,
    );
    expect(registry).not.toHaveBeenCalled();
    expect(npm).not.toHaveBeenCalled();
  });

  it.each([
    { scripts: {} },
    { private: true },
    { publishConfig: { access: "public", registry: "https://example.org" } },
    { name: "@other/ui" },
    { version: "9.9.9" },
  ])("rejects unsafe manifests %j", async (extra) => {
    const f = fixture(["ui"], extra);
    onTestFinished(f.cleanup);
    await expect(runPublish(f.options, npm)).rejects.toThrow(/manifest/i);
  });

  it("only verifies identical published bytes and never writes in verify mode", async () => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const verify = () => runPublish({ ...f.options, verify: true }, npm);
    const response = (integrity: string) =>
      Response.json({ name: "@mydevstudio/ui", versions: { [version]: { dist: { integrity } } } });
    await expect(verify()).resolves.toBe(2);
    registry.mockReturnValueOnce(response(f.integrity)).mockReturnValueOnce(response("different"));
    await expect(verify()).resolves.toBe(0);
    await expect(verify()).rejects.toThrow(/conflict/i);
    expect(npm).not.toHaveBeenCalled();
    expect(existsSync(join(f.root, "ui.tgz.accepted"))).toBe(false);
  });

  it("never resubmits the retired package, staged packages or matching receipts", async () => {
    const f = fixture(["ui", "dev-tools", "services"]);
    onTestFinished(f.cleanup);
    f.write("ui.tgz.accepted", f.integrity);
    registry
      .mockReturnValueOnce(missing())
      .mockReturnValueOnce(missing())
      .mockReturnValueOnce(
        Response.json({ name: "@mydevstudio/services", versions: { "0.0.0-stage": {} } }),
      );
    await runPublish({ ...f.options, resume: true }, npm);
    expect(npm).not.toHaveBeenCalled();
    f.write("ui.tgz.accepted", "mismatch");
    await expect(runPublish({ ...f.options, resume: true }, npm)).rejects.toThrow(/receipt/i);
  });

  it("rechecks npm before submitting and skips packages accepted elsewhere", async () => {
    const f = fixture(["devtools", "services"]);
    onTestFinished(f.cleanup);
    registry
      .mockReturnValueOnce(missing())
      .mockReturnValueOnce(missing())
      .mockReturnValueOnce(
        Response.json({
          name: "@mydevstudio/devtools",
          versions: { [version]: { dist: { integrity: f.integrity } } },
        }),
      );
    await runPublish({ ...f.options, accepted: ["services"], resume: true }, npm);
    expect(npm.mock.calls.map(([args]) => args[0])).toEqual(["config", "whoami"]);
  });

  it("requires an account and leaves no receipt after a failed upload", async () => {
    const f = fixture();
    onTestFinished(f.cleanup);
    await expect(runPublish({ ...f.options, publish: true, user: undefined }, npm)).rejects.toThrow(
      /--user/,
    );
    npm.mockImplementation((args) => {
      if (args[0] === "publish") throw new Error("Upload failed");
      return args[0] === "whoami" ? user : "undefined";
    });
    await expect(runPublish({ ...f.options, publish: true }, npm)).rejects.toThrow(/Upload failed/);
    expect(existsSync(join(f.root, "ui.tgz.accepted"))).toBe(false);
  });

  it("checks the scope and account, then saves a receipt before retrying a 404", async () => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const publish = () => runPublish({ ...f.options, publish: true }, npm);
    npm.mockReturnValueOnce("https://example.org/");
    await expect(publish()).rejects.toThrow(/registry/i);
    await expect(runPublish({ ...f.options, publish: true, user: "other" }, npm)).rejects.toThrow(
      /account/i,
    );
    await publish();
    expect(readFileSync(join(f.root, "ui.tgz.accepted"), "utf8").trim()).toBe(f.integrity);
    await runPublish({ ...f.options, resume: true }, npm);
    const uploads = npm.mock.calls.filter(([args]) => args[0] === "publish");
    expect(uploads).toHaveLength(1);
    expect(uploads[0]?.[0]).toEqual(
      expect.arrayContaining(["--ignore-scripts", "--access=public", "--tag=latest"]),
    );
  });
});
