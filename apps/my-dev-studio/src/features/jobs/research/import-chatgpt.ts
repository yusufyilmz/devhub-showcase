import { createJobResearchImporter } from "@internal/lib/services/job-research";

import { jobStorageSettings } from "@/features/jobs/get-config";

export const importChatgptResearch = createJobResearchImporter(jobStorageSettings);
