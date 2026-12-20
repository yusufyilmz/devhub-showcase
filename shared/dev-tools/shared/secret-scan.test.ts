import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { scanWorktree } from "./secret-scan.ts";

const marker = ["BEGIN", "PRIVATE KEY"].join(" ");

function captureScan(root: string) {
  const stdout = vi.spyOn(process.stdout, "write").mockReturnValue(true);
  const stderr = vi.spyOn(process.stderr, "write").mockReturnValue(true);
  const status = scanWorktree(root);
  return { errors: stderr.mock.calls.join(""), output: stdout.mock.calls.join(""), status };
}

describe("worktree secret scanning", () => {
  let root: string;
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "secret-scan-"));
  });
  afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(root, { force: true, recursive: true });
  });

  it("reports success after reading every selected file", () => {
    fs.writeFileSync(path.join(root, "clean.txt"), "Nothing sensitive here");
    const { status, output } = captureScan(root);
    expect(status).toBe(0);
    expect(output).toContain("No obvious secrets found");
  });

  it("retains the match exit code when the scan completes", () => {
    fs.writeFileSync(path.join(root, "match.txt"), marker);
    const { status, errors, output } = captureScan(root);
    expect(status).toBe(1);
    expect(errors).toContain("Possible secret: match.txt");
    expect(errors + output).not.toContain(marker);
  });

  it("reports unreadable files without exposing absolute paths or exception details", () => {
    fs.writeFileSync(path.join(root, "unreadable.txt"), "");
    vi.spyOn(fs, "readFileSync").mockImplementationOnce(() => {
      throw new Error("private error details");
    });
    const { errors, output, status } = captureScan(root);
    expect(status).toBe(2);
    expect(errors).toContain("unreadable.txt");
    expect(errors).toContain("Scan incomplete");
    expect(errors).not.toContain(root);
    expect(errors).not.toContain("private error details");
    expect(output).not.toContain("No obvious secrets found");
  });

  it("continues after a read failure and reports matches without file contents", () => {
    for (const name of ["first.txt", "second.txt"]) fs.writeFileSync(path.join(root, name), marker);
    vi.spyOn(fs, "readFileSync").mockImplementationOnce(() => {
      throw new Error("read failed");
    });
    const { errors, output, status } = captureScan(root);
    expect(status).toBe(2);
    expect(errors).toContain("Scan incomplete");
    expect(errors).toContain("Possible secret");
    expect(errors + output).not.toContain(marker);
  });

  it("reports an incomplete scan for an inaccessible directory", () => {
    const { errors, status } = captureScan(path.join(root, "missing"));
    expect(status).toBe(2);
    expect(errors).toContain("Scan incomplete");
    expect(errors).not.toContain(root);
  });
});
