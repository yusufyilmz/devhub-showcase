import { assessJobMatches } from "@internal/assistant";
import { createJobDiscoveryWorker } from "@internal/lib/services/job-worker";

import {
  adzunaCacheEnabled,
  adzunaCacheTtl,
  jobProviders,
  jobStorageSettings,
  jobsPushConfig,
  providerDailyLimit,
} from "@/features/jobs/services/get-config";

export function getJobDiscoveryWorker() {
  return createJobDiscoveryWorker({
    assessJobMatches,
    cacheEnabled: adzunaCacheEnabled,
    cacheTtl: adzunaCacheTtl,
    jobProviders,
    jobsPushConfig,
    providerDailyLimit,
    storage: jobStorageSettings(),
  });
}
