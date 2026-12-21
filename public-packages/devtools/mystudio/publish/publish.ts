import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join } from "node:path";
import { isDeepStrictEqual } from "node:util";

export type PublishOptions = {
  dir: string;
  version: string;
  checksums?: string;
  package?: string[];
  accepted?: string[];
  user?: string;
  tag?: string;
  verify?: boolean;
  publish?: boolean;
  resume?: boolean;
};

const registry = "https://registry.npmjs.org/";

function readChecksums(options: PublishOptions) {
  const sums = new Map<string, string>();
  const file = options.checksums ?? join(options.dir, "SHA512SUMS");
  for (const line of readFileSync(file, "utf8").trimEnd().split(/\r?\n/)) {
    const match = /^([a-f0-9]{128}) [ *](dev-tools|devtools|services|ui)\.tgz$/.exec(line);
    if (!match || sums.has(match[2]!)) throw new Error("Invalid or duplicate SHA512SUMS entry");
    sums.set(match[2]!, match[1]!);
  }
  for (const name of [...(options.package ?? []), ...(options.accepted ?? [])]) {
    if (!sums.has(name)) throw new Error(`Unknown package in SHA512SUMS: ${name}`);
  }
  return sums;
}

function checkArchive(options: PublishOptions, shortName: string, digest: string) {
  const name = `@mystudio/${shortName}`;
  const file = `${shortName}.tgz`;
  const path = join(options.dir, file);
  const bytes = readFileSync(path);
  if (createHash("sha512").update(bytes).digest("hex") !== digest) {
    throw new Error(`Checksum mismatch for ${file}`);
  }
  const manifest = JSON.parse(
    execFileSync("tar", ["-xOzf", "-", "package/package.json"], { encoding: "utf8", input: bytes }),
  );
  if (
    manifest.name !== name ||
    manifest.version !== options.version ||
    manifest.private ||
    manifest.scripts ||
    !isDeepStrictEqual(manifest.publishConfig, { access: "public" })
  ) {
    throw new Error(`Unexpected release manifest for ${name}`);
  }
  // The retired dev-tools archive was already accepted before receipts were introduced.
  const accepted = shortName === "dev-tools" || options.accepted?.includes(shortName);
  const integrity = `sha512-${Buffer.from(digest, "hex").toString("base64")}`;
  return {
    accepted,
    bytes,
    file,
    integrity,
    name,
    receipt: `${path}.accepted`,
    version: options.version,
  };
}

type Archive = ReturnType<typeof checkArchive>;

function hasReceipt(pkg: Archive) {
  if (!existsSync(pkg.receipt)) return false;
  if (readFileSync(pkg.receipt, "utf8").trim() !== pkg.integrity) {
    throw new Error(`Unexpected receipt for ${pkg.name}`);
  }
  return true;
}

function record(pkg: Archive) {
  if (!hasReceipt(pkg))
    writeFileSync(pkg.receipt, `${pkg.integrity}\n`, { flag: "wx", mode: 0o600 });
}

type State = "pending" | "absent" | "verified";

async function status(pkg: Archive): Promise<State> {
  const submitted = hasReceipt(pkg) || pkg.accepted;
  const response = await fetch(registry + pkg.name.replace("/", "%2f"), {
    headers: { "cache-control": "no-cache" },
    redirect: "error",
    signal: AbortSignal.timeout(20_000),
  });
  if (response.status === 404) return submitted ? "pending" : "absent";
  if (!response.ok) throw new Error(`npm returned ${response.status} for ${pkg.name}`);
  const metadata = (await response.json()) as {
    name?: string;
    versions?: Record<string, { dist?: { integrity?: string } } | undefined>;
  };
  if (metadata.name !== pkg.name) throw new Error(`Unexpected npm name for ${pkg.name}`);
  const published = metadata.versions?.[pkg.version];
  if (!published) {
    if (metadata.versions?.["0.0.0-stage"] && Object.keys(metadata.versions).length === 1)
      return "pending";
    throw new Error(`A different release exists for ${pkg.name}. Review before publishing.`);
  }
  if (published.dist?.integrity !== pkg.integrity)
    throw new Error(`Conflicting version for ${pkg.name}`);
  return "verified";
}

async function inspect(packages: Archive[]) {
  const states = await Promise.all(packages.map(status));
  packages.forEach((pkg, i) => console.log(`${pkg.name}@${pkg.version}`, states[i]));
  return states;
}

function npm(args: string[], cwd: string) {
  const bin = dirname(process.execPath);
  return execFileSync(
    join(bin, "npm"),
    [
      ...args,
      `--registry=${registry}`,
      "--fetch-retries=0",
      "--fetch-timeout=30000",
      "--logs-max=0",
    ],
    {
      cwd,
      encoding: "utf8",
      env: { ...process.env, PATH: bin + delimiter + process.env.PATH },
      stdio: args[0] === "publish" ? "inherit" : ["ignore", "pipe", "inherit"],
    },
  )?.trim();
}

async function submit(packages: Archive[], options: PublishOptions, invoke: typeof npm) {
  // Keep npm away from project .npmrc files and publish only the bytes checked above.
  const cwd = mkdtempSync(join(tmpdir(), "studio-publish-"));
  try {
    const scope = invoke(["config", "get", "@mystudio:registry"], cwd);
    if (scope !== "undefined" && scope !== registry)
      throw new Error("Review the custom scope registry before publishing.");
    if (invoke(["whoami"], cwd) !== options.user)
      throw new Error("Unexpected npm account. Check --user.");
    for (const pkg of packages) {
      if ((await status(pkg)) === "absent") {
        writeFileSync(join(cwd, pkg.file), pkg.bytes, { flag: "wx", mode: 0o600 });
        invoke(
          [
            "publish",
            `./${pkg.file}`,
            "--access=public",
            "--ignore-scripts",
            `--tag=${options.tag ?? "latest"}`,
          ],
          cwd,
        );
        console.log("npm accepted", pkg.name);
      }
      record(pkg);
    }
  } finally {
    rmSync(cwd, { force: true, recursive: true });
  }
}

export async function runPublish(options: PublishOptions, invoke = npm) {
  if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(options.version))
    throw new Error("Expected a stable --version");
  if (options.tag !== undefined && !/^[a-z][a-z0-9._-]*$/.test(options.tag))
    throw new Error("Invalid --tag");
  const upload = options.publish || options.resume;
  if (upload && !options.user?.trim())
    throw new Error("Specify --user to confirm the expected npm account");
  const sums = readChecksums(options);
  const packages = [...sums]
    .filter(([name]) => !options.package || options.package.includes(name))
    .map(([name, digest]) => checkArchive(options, name, digest));
  console.log(
    "Verified local archives",
    packages.map((pkg) => `${pkg.name}@${pkg.version}`).join(", "),
  );
  if (!options.verify && !upload) return 0;
  const states = await inspect(packages);
  if (options.verify) return states.every((state) => state === "verified") ? 0 : 2;
  const remaining = packages.filter((pkg, i) => {
    if (states[i] === "absent") return true;
    record(pkg);
    return false;
  });
  if (remaining.length) await submit(remaining, options, invoke);
  const finalStates = remaining.length ? await inspect(packages) : states;
  if (finalStates.includes("pending")) console.log("Check later with --verify.");
  return 0;
}
