import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";

import { needsPublish, releaseVersion, retainCandidate } from "./release.mjs";

describe("npm release candidates", () => {
  it("retains the checked bytes once for each expected package", (t) => {
    const dir = mkdtempSync(join(tmpdir(), "release-fixture-"));
    t.after(() => rmSync(dir, { force: true, recursive: true }));
    const destination = join(dir, "checked");
    writeFileSync(join(dir, "package.tgz"), "verified fixture");
    assert.match(releaseVersion, /^\d+\.\d+\.\d+$/);
    for (const name of ["dev-tools", "services", "ui"]) {
      retainCandidate(name, dir, destination);
      assert.equal(readFileSync(join(destination, `${name}.tgz`), "utf8"), "verified fixture");
      assert.throws(() => retainCandidate(name, dir, destination), /EEXIST/);
    }
    assert.throws(() => retainCandidate("other", dir, destination), /Unexpected package/);
  });
});

describe("npm release preflight", () => {
  const name = "@mydevstudio/services";
  const integrity = "fixture";
  const metadata = (latest, digest) =>
    Response.json({
      "dist-tags": { latest },
      versions: { [releaseVersion]: { dist: { integrity: digest } } },
    });

  it("allows a new package or a new version", async () => {
    assert.equal(await needsPublish(name, integrity, new Response(null, { status: 404 })), true);
    assert.equal(
      await needsPublish(
        name,
        integrity,
        Response.json({
          "dist-tags": { latest: "0.0.0" },
          versions: {},
        }),
      ),
      true,
    );
  });

  it("skips matching uploads and stops on conflicting bytes or registry failures", async () => {
    assert.equal(await needsPublish(name, integrity, metadata(releaseVersion, integrity)), false);
    await assert.rejects(
      needsPublish(name, integrity, metadata(releaseVersion, "other")),
      /different/,
    );
    await assert.rejects(needsPublish(name, integrity, new Response(null, { status: 503 })), /503/);
    await assert.rejects(
      needsPublish(
        name,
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
