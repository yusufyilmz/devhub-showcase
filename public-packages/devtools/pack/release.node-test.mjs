import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";

import { isReleaseMerge, needsPublish, retainCandidate } from "./release.mjs";

describe("npm release authorization", () => {
  it("requires the bot's merged release from this repository at the event SHA on main", () => {
    const sha = "a".repeat(40);
    const repository = "yusufyilmz/mydevstudio";
    const head = { ref: "changeset-release/main", repo: { full_name: repository } };
    const pr = {
      base: { ref: "main", repo: { full_name: repository } },
      head,
      merge_commit_sha: sha,
      merged_at: "2026-12-20T18:22:45Z",
      state: "closed",
      user: { login: "github-actions[bot]" },
    };
    assert.ok(isReleaseMerge(pr, sha));
    assert.ok(!isReleaseMerge(pr, "b".repeat(40)));
    for (const change of [
      { merged_at: null },
      { state: "open" },
      { base: { ...pr.base, repo: { full_name: "fork/mydevstudio" } } },
      { base: { ref: "other" } },
      { user: { login: "other" } },
      { head: { ...head, ref: "other" } },
      { head: { ...head, repo: { full_name: "fork/mydevstudio" } } },
      { head: { ...head, repo: null } },
    ]) {
      assert.ok(!isReleaseMerge({ ...pr, ...change }, sha));
    }
  });
});

describe("npm release candidates", () => {
  it("retains the checked bytes once for each expected package", (t) => {
    const dir = mkdtempSync(join(tmpdir(), "release-fixture-"));
    t.after(() => rmSync(dir, { force: true, recursive: true }));
    const destination = join(dir, "checked");
    writeFileSync(join(dir, "package.tgz"), "verified fixture");
    for (const name of ["devtools", "services", "ui"]) {
      retainCandidate(name, dir, destination);
      assert.equal(readFileSync(join(destination, `${name}.tgz`), "utf8"), "verified fixture");
      assert.throws(() => retainCandidate(name, dir, destination), /EEXIST/);
    }
    assert.throws(() => retainCandidate("other", dir, destination), /Unexpected package/);
  });
});

describe("npm release preflight", () => {
  const name = "@mydevstudio/services";
  const releaseVersion = "1.2.3";
  const integrity = "fixture";
  const metadata = (latest, digest) =>
    Response.json({
      "dist-tags": { latest },
      versions: { [releaseVersion]: { dist: { integrity: digest } } },
    });

  it("allows a new package or a new version", async () => {
    assert.equal(
      await needsPublish(name, releaseVersion, integrity, new Response(null, { status: 404 })),
      true,
    );
    assert.equal(
      await needsPublish(
        name,
        releaseVersion,
        integrity,
        Response.json({
          "dist-tags": { latest: "0.0.0" },
          versions: {},
        }),
      ),
      true,
    );
  });

  it("uses the selected package version when the registry has a different release", async () => {
    assert.equal(
      await needsPublish(name, "1.2.4", integrity, metadata(releaseVersion, "other")),
      true,
    );
  });

  it("skips matching uploads and stops on conflicting bytes or registry failures", async () => {
    assert.equal(
      await needsPublish(name, releaseVersion, integrity, metadata(releaseVersion, integrity)),
      false,
    );
    await assert.rejects(
      needsPublish(name, releaseVersion, integrity, metadata(releaseVersion, "other")),
      /different/,
    );
    await assert.rejects(
      needsPublish(name, releaseVersion, integrity, new Response(null, { status: 503 })),
      /503/,
    );
    await assert.rejects(
      needsPublish(
        name,
        releaseVersion,
        integrity,
        Response.json({
          "dist-tags": { latest: "9999.0.0" },
          versions: {},
        }),
      ),
      /older/,
    );
  });
});
