import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";

import { needsPublish, retainCandidate } from "./release.mjs";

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
