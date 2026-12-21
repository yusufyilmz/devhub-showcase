import { redirect } from "next/navigation";

import { ProfileAccessError } from "@internal/lib/services/profile";

import { appConfig } from "../../config";
import { readWorkspaceSnapshot } from "../../lib/auth";
import { ownerPath, withLayout } from "../../utils/origins";

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ layout?: string | string[] }>;
}) {
  const { layout } = await searchParams;
  const snapshot = await readWorkspaceSnapshot().catch((error: unknown) => {
    if (error instanceof ProfileAccessError) redirect(withLayout(appConfig.routes.login, layout));
    return null;
  });
  if (!snapshot) redirect(appConfig.routes.setupFailed);
  redirect(ownerPath(snapshot, layout));
}
