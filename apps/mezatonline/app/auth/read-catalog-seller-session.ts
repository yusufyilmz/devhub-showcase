import { readSellerApplication } from "@shared/mezatonline-lib/repositories/seller-applications";

import { readVerifiedSession } from "@/app/auth/session";

export async function readCatalogSellerSession() {
  const session = await readVerifiedSession();
  if (!session) return null;
  const { data } = await readSellerApplication(session.client, session.userId);
  return data?.status === "verified" ? session : null;
}
