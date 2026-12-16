import { assessJobMatches } from "@shared/assistant";
import { createJobDiscoveryWorker } from "@shared/lib/services/job-worker";

import {
  adzunaCacheEnabled,
  adzunaCacheTtl,
  jobProviders,
  jobStorageSettings,
  jobsPushConfig,
  providerDailyLimit,
} from "@/features/jobs/get-config";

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
