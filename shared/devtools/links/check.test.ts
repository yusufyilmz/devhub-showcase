import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { checkLinks, reportLinks } from "./check.ts";

const link = "https://sample-user:sample-pass@example.invalid/private-path?edition=sample-id#part";

describe("external link diagnostics", () => {
  let root: string;
  beforeEach(() => {
    root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "check-links-")));
    fs.writeFileSync(path.join(root, "README.md"), `# Guide\n\n[Read](${link})`);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    fs.rmSync(root, { force: true, recursive: true });
  });

  it.each(["HTTP 404", "Network error"])("reports only the host and %s", async (reason) => {
    const request = vi.fn<typeof fetch>();
    if (reason === "HTTP 404") request.mockResolvedValue(new Response(null, { status: 404 }));
    else request.mockRejectedValue(new Error(`Request failed for ${link}`));
    vi.stubGlobal("fetch", request);
    const stdout = vi.spyOn(process.stdout, "write").mockReturnValue(true);
    const stderr = vi.spyOn(process.stderr, "write").mockReturnValue(true);

    const issues = await checkLinks({ root });
    expect(await reportLinks({ root })).toBe(1);
    expect(request).toHaveBeenCalledWith(link, expect.anything());
    const message = `example.invalid: ${reason}`;
    expect(issues).toEqual([
      { file: "README.md", line: 3, message, rule: "external-link", severity: "error" },
    ]);
    expect(stderr.mock.calls.join("")).toContain(`README.md:3: ${message}`);
    expect([...stdout.mock.calls, ...stderr.mock.calls].join("")).not.toMatch(
      /sample-|private-path|edition|#part/,
    );
  });

  it("makes no requests in local mode", async () => {
    const request = vi.fn();
    vi.stubGlobal("fetch", request);
    expect(await checkLinks({ external: false, root })).toEqual([]);
    expect(request).not.toHaveBeenCalled();
  });

  it("reports invalid external links without echoing the original value", async () => {
    fs.writeFileSync(path.join(root, "README.md"), "[Read](https://?edition=sample-id)");
    const request = vi.fn();
    vi.stubGlobal("fetch", request);
    expect(await checkLinks({ root })).toEqual([
      {
        file: "README.md",
        line: 1,
        message: "Invalid external URL",
        rule: "external-link",
        severity: "error",
      },
    ]);
    expect(request).not.toHaveBeenCalled();
  });
});
