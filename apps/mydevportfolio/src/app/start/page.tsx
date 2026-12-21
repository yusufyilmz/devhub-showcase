import { redirect } from "next/navigation";

import { ProfileAccessError } from "@internal/lib/services/profile";

import { readWorkspaceSnapshot } from "../../lib/auth";
import { ownerPath, withLayout } from "../../utils/origins";

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ layout?: string | string[] }>;
}) {
  const { layout } = await searchParams;
  const snapshot = await readWorkspaceSnapshot().catch((error: unknown) => {
    if (error instanceof ProfileAccessError) redirect(withLayout("/login", layout));
    return null;
  });
  if (!snapshot) redirect("/login?error=setup");
  redirect(ownerPath(snapshot, layout));
}
