import { notFound, redirect } from "next/navigation";

import { isPlaceholderUsername, usernameSchema } from "@internal/types";

import { requireWorkspace } from "../../../lib/auth";
import { ownerPath, withLayout } from "../../../utils/origins";

// The URL cannot select a draft. Always resolve the verified user first.
export async function ownerDraft(username?: string, layout?: unknown) {
  const workspace = await requireWorkspace().catch(() => redirect(withLayout("/login", layout)));
  const snapshot = await workspace.readProfile();
  if (!snapshot?.id || (username !== undefined && username !== snapshot.username)) notFound();
  const destination = ownerPath(snapshot, layout);
  const needsSetup = destination.split("?")[0] === "/setup";
  if (needsSetup !== (username === undefined)) redirect(destination);
  const handle = usernameSchema.safeParse(snapshot.username);
  return {
    initial: {
      ...snapshot,
      id: snapshot.id,
      username: handle.success && !isPlaceholderUsername(handle.data) ? handle.data : "",
    },
    ownerId: workspace.user.id,
  };
}
