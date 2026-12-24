import { settings } from "../../shared/settings.ts";

/** Split the remote-tracking ref so commands can push to its remote and compare with its branch. */
export function pullRequestBase(ref = settings.pr?.base ?? "origin/main") {
  const [, remote, branch] = /^([^/\s]+)\/(\S+)$/.exec(ref) ?? [];
  if (!remote || !branch) {
    throw new Error(`Set pr.base in repo-cli.json to <remote>/<branch>, not "${ref}".`);
  }
  return { branch, ref, remote };
}
