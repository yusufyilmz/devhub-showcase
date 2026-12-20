import { createFitnessNotificationHandlers } from "@internal/lib/services/fitness-notifications";
import { sameOrigin } from "@mydevstudio/services/auth";

import { env } from "@/env";

import { fitnessOwner } from "./owner";

export const fitnessNotifications = createFitnessNotificationHandlers({
  application: { id: "studio-fitness", url: "/studio/fitness" },
  configuration: () => ({
    cronSecret: env.CRON_SECRET,
    privateKey: env.SUPABASE_DB_URL ? env.WEB_PUSH_PRIVATE_KEY : undefined,
    publicKey: env.WEB_PUSH_PUBLIC_KEY,
    subject: env.WEB_PUSH_SUBJECT,
  }),
  identify: async (request) => (await fitnessOwner(request))?.user.id ?? null,
  sameOrigin,
});
