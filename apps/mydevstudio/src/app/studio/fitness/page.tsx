import { redirect } from "next/navigation";

import { requireConfirmedUser } from "@mydevstudio/services/auth";
import { createClient } from "@mydevstudio/services/auth/server";

import { env } from "@/env";
import { FitnessPush } from "@/features/fitness/components/FitnessPush";
import { FitnessWorkspace } from "@/features/fitness/components/FitnessWorkspace";

export const metadata = { title: "Fitness" };

export default async function FitnessPage() {
  const user = await requireConfirmedUser(await createClient(env)).catch(() => null);
  if (!user) redirect("/login");
  return (
    <FitnessWorkspace accountId={user.id} key={user.id}>
      <FitnessPush accountId={user.id} />
    </FitnessWorkspace>
  );
}
