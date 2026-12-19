import { redirect } from "next/navigation";

import { requireConfirmedUser } from "@shared/auth";
import { createClient } from "@shared/auth/server";

import { FitnessPush } from "@/features/fitness/FitnessPush";
import { FitnessWorkspace } from "@/features/fitness/FitnessWorkspace";

export const metadata = { title: "Fitness" };

export default async function FitnessPage() {
  const user = await requireConfirmedUser(await createClient()).catch(() => null);
  if (!user) redirect("/login");
  return (
    <FitnessWorkspace accountId={user.id} key={user.id}>
      <FitnessPush accountId={user.id} />
    </FitnessWorkspace>
  );
}
