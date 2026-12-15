import { redirect } from "next/navigation";

import { cvPath } from "@shared/types";

import { getPublicProfile } from "@/features/pageforge/portfolios/public/get-profile";

export default async function PublicCvRedirectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const snapshot = await getPublicProfile((await params).id);
  if (snapshot.username) redirect(cvPath(snapshot.username));
  redirect("/");
}
