import { managedPortfolioWorkspace } from "@internal/lib/services/managed-portfolios";
import { createPublicationSchedule } from "@internal/lib/services/publication-schedule";

import { env } from "@/env";
import { requireWorkspace } from "@/features/auth/services/get-auth";

export const { runSchedule } = createPublicationSchedule({
  schedulerConfigured: () =>
    Boolean(env.CRON_SECRET && env.CRON_SECRET.length >= 32 && env.SUPABASE_SERVICE_ROLE_KEY),
  workspace: (id) => (id ? managedPortfolioWorkspace(id) : requireWorkspace()),
});
